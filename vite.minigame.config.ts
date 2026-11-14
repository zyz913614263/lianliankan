import { execFileSync } from "node:child_process"
import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs"
import { dirname, extname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig, type Plugin } from "vite"

const root = dirname(fileURLToPath(import.meta.url))
const assetRoot = join(root, "src/renderer/assets")
const outDir = join(root, "wx")

function packImages() {
  const destination = join(outDir, "package-assets")
  mkdirSync(destination, { recursive: true })
  const output = execFileSync(
    "python",
    [join(root, "scripts/pack-minigame-images.py"), assetRoot, destination],
    { encoding: "utf8" },
  )
  const mapping = JSON.parse(output) as Record<string, string>
  const used: Record<string, string> = {}
  for (const [key, packed] of Object.entries(mapping)) {
    if (UNUSED_IMAGES.has(key)) continue
    used[key] = packed
  }
  pruneImages(destination, destination, new Set(Object.values(used)))
  return used
}

const PACKED_EXT = new Set([".webp", ".mp3", ".png", ".jpg", ".jpeg", ".gif", ".wav", ".ogg", ".aac", ".m4a"])

const UNUSED_IMAGES = new Set([
  "rotate.webp",
  "textures/1.webp",
  "textures/3.webp",
  "textures/4.webp",
  "textures/5.webp",
  "tiles/dargonr.webp",
  "tiles/mutation4.webp",
  "tiles/mutation5.webp",
  "tiles/taijituk1.webp",
  "tiles/taijituk2.webp",
])

const UNUSED_AUDIO = new Set(["clack.mp3", "earthquake.mp3"])

function copyPacked(from: string, to: string) {
  mkdirSync(to, { recursive: true })
  for (const name of readdirSync(from)) {
    const source = join(from, name)
    const target = join(to, name)
    if (statSync(source).isDirectory()) {
      copyPacked(source, target)
      continue
    }
    const ext = extname(name).toLowerCase()
    if (ext === ".webp" || ext === ".mp3" || !PACKED_EXT.has(ext)) continue
    cpSync(source, target)
  }
}

function pruneImages(root: string, dir: string, keep: Set<string>) {
  for (const name of readdirSync(dir)) {
    const target = join(dir, name)
    if (statSync(target).isDirectory()) {
      pruneImages(root, target, keep)
      continue
    }
    const ext = extname(name).toLowerCase()
    if (ext !== ".png" && ext !== ".jpg" && ext !== ".jpeg") continue
    const rel = target.slice(root.length + 1).replaceAll("\\", "/")
    if (!keep.has(rel)) rmSync(target, { force: true })
  }
}

function copyAudio() {
  const destination = join(outDir, "package-audio")
  rmSync(destination, { recursive: true, force: true })
  mkdirSync(destination, { recursive: true })
  for (const folder of ["sounds", "music"]) {
    const source = join(assetRoot, folder)
    const target = join(destination, folder)
    mkdirSync(target, { recursive: true })
    for (const name of readdirSync(source)) {
      if (extname(name).toLowerCase() !== ".mp3" || UNUSED_AUDIO.has(name)) continue
      cpSync(join(source, name), join(target, name))
    }
  }
  writeFileSync(join(destination, "game.js"), "module.exports = { ready: true }\n")
}

function copyAssets(): Plugin {
  return {
    name: "copy-minigame-assets",
    closeBundle() {
      const destination = join(outDir, "package-assets")
      mkdirSync(destination, { recursive: true })
      copyPacked(assetRoot, destination)
      rmSync(join(destination, "sounds"), { recursive: true, force: true })
      rmSync(join(destination, "music"), { recursive: true, force: true })
      copyAudio()
      for (const stale of ["assets.ts", "BraveGates.otf"]) {
        rmSync(join(destination, stale), { force: true })
      }
      writeFileSync(
        join(destination, "game.js"),
        "module.exports = { ready: true }\n",
      )
      const packedFont = join(destination, "fonts")
      mkdirSync(packedFont, { recursive: true })
      cpSync(join(root, "src/minigame/fonts/BraveGates.ttf"), join(packedFont, "BraveGates.ttf"))
      rmSync(join(outDir, "fonts"), { recursive: true, force: true })
    },
  }
}

const polyfill = `
;var g = typeof GameGlobal !== "undefined" ? GameGlobal : typeof globalThis !== "undefined" ? globalThis : this;
if (g) {
if (!g.crypto || !g.crypto.getRandomValues) {
  g.crypto = {
    getRandomValues: function (array) {
      for (var i = 0; i < array.length; i++) array[i] = Math.floor(Math.random() * 256);
      return array;
    }
  };
}
g.navigator = g.navigator || { language: "zh-CN", userAgent: "MicroMessenger minigame" };
if (typeof g.FormData !== "function") {
  g.FormData = function FormData() {};
}
var crypto = g.crypto;
var navigator = g.navigator;
var FormData = g.FormData;
if (!g.localStorage) {
  g.localStorage = {
    getItem: function (key) {
      try {
        var value = wx.getStorageSync(key);
        if (value === "" || value === undefined || value === null) return null;
        return typeof value === "string" ? value : JSON.stringify(value);
      } catch (error) {
        return null;
      }
    },
    setItem: function (key, value) {
      wx.setStorageSync(key, String(value));
    },
    removeItem: function (key) {
      wx.removeStorageSync(key);
    }
  };
}
if (!g.document) {
  g.document = {
    documentElement: { lang: "zh", style: {} },
    body: { style: {}, appendChild: function () {}, removeChild: function () {} },
    createElement: function () { return { style: {}, appendChild: function () {}, setAttribute: function () {} }; },
    addEventListener: function () {},
    removeEventListener: function () {},
    querySelector: function () { return null; },
    getElementById: function () { return null; }
  };
}
g.window = g;
g.globalThis = g;
if (typeof g.queueMicrotask !== "function") {
  g.queueMicrotask = function (callback) {
    if (typeof Promise === "function") {
      Promise.resolve().then(callback).catch(function (error) {
        setTimeout(function () { throw error; }, 0);
      });
      return;
    }
    setTimeout(callback, 0);
  };
}
if (!g.performance || typeof g.performance.now !== "function") {
  var performanceOrigin = Date.now();
  g.performance = {
    now: function () { return Date.now() - performanceOrigin; },
    timeOrigin: performanceOrigin
  };
}
var localStorage = g.localStorage;
var document = g.document;
var queueMicrotask = g.queueMicrotask;
var performance = g.performance;
}
`

export default defineConfig({
  resolve: {
    alias: [
      {
        find: "@/components/audio",
        replacement: join(root, "src/minigame/audio.ts"),
      },
      {
        find: "@/lib/observability",
        replacement: join(root, "src/minigame/observability.ts"),
      },
      {
        find: /^(?:@\/lib\/observability|\.\/observability)$/,
        replacement: join(root, "src/minigame/observability.ts"),
      },
      { find: "@", replacement: join(root, "src/renderer") },
    ],
  },
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
    __ASSET_PACK__: JSON.stringify(packImages()),
  },
  build: {
    target: "es2018",
    outDir,
    emptyOutDir: false,
    sourcemap: false,
    minify: false,
    copyPublicDir: false,
    lib: {
      entry: join(root, "src/minigame/main.ts"),
      formats: ["iife"],
      name: "WhatajongMinigame",
      fileName: () => "game.js",
    },
    rollupOptions: {
      output: {
        banner: polyfill,
        inlineDynamicImports: true,
      },
    },
  },
  plugins: [copyAssets()],
})

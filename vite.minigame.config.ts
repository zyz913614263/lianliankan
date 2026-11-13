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
  return JSON.parse(output) as Record<string, string>
}

const PACKED_EXT = new Set([".webp", ".mp3", ".png", ".jpg", ".jpeg", ".gif", ".wav", ".ogg", ".aac", ".m4a"])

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
    if (ext === ".webp" || !PACKED_EXT.has(ext)) continue
    cpSync(source, target)
  }
}

function copyAssets(): Plugin {
  return {
    name: "copy-minigame-assets",
    closeBundle() {
      const destination = join(outDir, "package-assets")
      mkdirSync(destination, { recursive: true })
      copyPacked(assetRoot, destination)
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
var crypto = g.crypto;
var navigator = g.navigator;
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

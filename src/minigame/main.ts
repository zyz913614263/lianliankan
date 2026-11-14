import { assetUrl } from "./assetUrl"
import { en } from "@/i18n/en"
import { resolveLocale } from "@/i18n/locale"
import { zh } from "@/i18n/zh"
import {
  type Tile,
  type TileDb,
  getActiveShadows,
  setShadowMemo,
  initTileDb,
  getCard,
  getMaterial,
  getAvailablePairs,
  getPenalty,
  isElement,
  isFree,
  isShiny,
  isTaijitu,
  isTaijituActive,
  mapGetHeight,
  mapGetLevels,
  mapGetWidth,
  isWind,
  opacity,
  selectTile,
} from "@/lib/game"
import {
  type AccentHue,
  alpha as hueAlpha,
  getHueColor,
  hueFromColor,
  hueFromMaterial,
} from "@/styles/colors"
import { shuffle } from "@/lib/rand"
import { createGlobalState } from "@/state/globalState"
import { type Game, createGameState, initialGameState } from "@/state/gameState"
import { createMutable } from "solid-js/store"
import { SANDBOXES, type SandboxTile } from "./rewardSandbox"
import { setMutable } from "@/state/persistantMutable"
import {
  type TileItem,
  REROLL_COST,
  TUTORIAL_SEED,
  buyTile,
  calculateIncome,
  createRunState,
  generateItems,
  getNextMaterial,
  getRoundFor,
  getRunLevels,
  initialRunState,
  levelForReward,
  roundPersistentKey,
  remainingCopies,
  roundProgress,
  stageAfterWin,
  unlockedLevel,
  upgradeTile,
} from "@/state/runState"
import { createDeckState, initializeDeckState } from "@/state/deckState"
import { createTileState, initializeTileState } from "@/state/tileState"
import { nanoid } from "nanoid"
import Rand from "rand-seed"
import { uniqueBy } from "remeda"
import { batch, createEffect, createRoot } from "solid-js"
import {
  animations,
  DELETED_DURATION,
  FLOATING_NUMBER_DURATION,
} from "@/state/animationState"
import { bindVolumes, play, playMusic, preloadSounds, syncMusicVolume } from "./audio"
import { type RankEntry, loadBoard, publishScore } from "./leaderboard"

const TILE_RATIO = 13 / 9
const DECK_CAPACITY = 163
let FONT = '"Microsoft YaHei", "PingFang SC", sans-serif'
const DICTS = { zh, en } as const

type View = "home" | "help" | "settings" | "rank" | "new" | "play"
type Hit = {
  x: number
  y: number
  w: number
  h: number
  onTap: () => void
}
type Placed = { x: number; y: number; w: number; h: number; z: number }
type Box = { x: number; y: number; w: number; h: number }
type BoardMetrics = {
  tileW: number
  tileH: number
  side: number
  originX: number
  originY: number
  axis: "vertical" | "horizontal"
  top?: Box
  bottom?: Box
  sideBar?: Box
}

let canvas: WechatMinigame.Canvas
let ctx: CanvasRenderingContext2D
let viewW = 390
let viewH = 844
let safeTop = 0
let safeRight = 0
let safeBottom = 0
let safeLeft = 0
let devtools = false
let dpr = 1
let progress = 0
let status = "正在加载牌面…"
let downloadSpeed = 0
let downloadBytes = 0
let downloadTotal = 0
let speedStamp = 0
let speedBytes = 0
let audioDownloading = false
let booted = false
let view: View = "home"
let helpStep = 0
let helpShown = -1
let helpAt = 0
let helpScroll = 0
let helpScrollMax = 0
let helpView: Box | null = null
let helpDragging = false
let upgradeItem: TileItem | null = null
let rewardKey = ""
let rewardItems: TileItem[] = []
let rewardCatalog: TileItem[] = []
let sandboxKey = ""
let sandboxStarted = 0
let sandboxSuit = ""
let sandboxTarget = 0
let sandboxDb: TileDb | null = null
let sandboxGame: Game | null = null
let hits: Hit[] = []
let boardCache: BoardMetrics | null = null
let lastTap = 0
let deckView: Box | null = null
let deckScroll = 0
let deckScrollMax = 0
let deckDragging = false
let deckLastY = 0
let shopShown = ""
let shopAt = 0
let shopRowKey = ""
let shopRowAt = 0
const shopTilt = new Map<string, number>()
let tutorialHighlight: Box | null = null
let tutorialReplay: (() => void) | null = null
let tutorialKey = ""
let tutorialAt = 0
const images = new Map<string, WechatMinigame.Image>()

let run: ReturnType<typeof createRunState>
let game: ReturnType<typeof createGameState>
let deck: ReturnType<typeof createDeckState>
let tiles: ReturnType<typeof createTileState>
let globalState: ReturnType<typeof createGlobalState>
let rankName = ""
let rankDraft = ""
let rankEntries: RankEntry[] = []
let rankKeyboard = false

function roundTitle(round: number) {
  const copy = text()
  const progress = roundProgress(round)
  if (progress.endless) return fill(copy.common.endlessRound, { round: progress.stage })
  return fill(copy.common.difficultyRound, {
    difficulty: progress.difficulty,
    round: progress.stage,
  })
}

function plain(value: string) {
  return value
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/::\w::/g, "")
}

function fill(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, key: string) =>
    String(vars[key] ?? ""),
  )
}

function text() {
  return DICTS[resolveLocale(globalState.locale)]
}

function boot() {
  canvas = wx.createCanvas()
  ctx = canvas.getContext("2d")
  resize()
  wx.onWindowResize(resize)
  drawLoading()
  try {
    wx.setKeepScreenOn({ keepScreenOn: true })
  } catch {
    // 保持常亮不是对局规则的一部分。
  }

  loadAssets("package-assets")
  const board = loadBoard()
  rankName = board.name
  rankEntries = board.entries
  wx.onKeyboardInput?.((res) => {
    if (view !== "rank") return
    rankDraft = res.value.slice(0, 12)
  })
  wx.onKeyboardConfirm?.((res) => {
    if (view !== "rank") return
    commitRankName(res.value)
  })

  wx.onTouchStart((event) => {
    const touch = event.touches[0]
    if (!touch || !booted) return
    const x = touch.x ?? touch.clientX
    const y = touch.y ?? touch.clientY
    const hit = [...hits]
      .reverse()
      .find(
        (box) =>
          x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h,
      )
    if (
      !hit &&
      !upgradeItem &&
      deckView &&
      x >= deckView.x &&
      x <= deckView.x + deckView.w &&
      y >= deckView.y &&
      y <= deckView.y + deckView.h
    ) {
      deckDragging = true
      deckLastY = y
      return
    }
    if (
      !hit &&
      helpView &&
      x >= helpView.x &&
      x <= helpView.x + helpView.w &&
      y >= helpView.y &&
      y <= helpView.y + helpView.h
    ) {
      helpDragging = true
      deckLastY = y
      return
    }
    const now = Date.now()
    if (now - lastTap < 280) return
    lastTap = now
    if (!hit) {
      upgradeItem = null
      return
    }
    hit.onTap()
  })

  wx.onTouchMove((event) => {
    if (!deckDragging) return
    const touch = event.touches[0]
    if (!touch) return
    const y = touch.y ?? touch.clientY
    deckScroll = Math.min(deckScrollMax, Math.max(0, deckScroll - (y - deckLastY)))
    deckLastY = y
  })
  wx.onTouchMove((event) => {
    if (!helpDragging) return
    const touch = event.touches[0]
    if (!touch) return
    const y = touch.y ?? touch.clientY
    helpScroll = Math.min(helpScrollMax, Math.max(0, helpScroll - (y - deckLastY)))
    deckLastY = y
  })
  wx.onTouchEnd(() => {
    deckDragging = false
    helpDragging = false
  })
}

function resetDownloadMeter() {
  downloadSpeed = 0
  downloadBytes = 0
  downloadTotal = 0
  speedStamp = 0
  speedBytes = 0
}

function noteDownload(res: {
  progress: number
  totalBytesWritten?: number
  totalBytesExpectedToWrite?: number
}) {
  progress = res.progress
  if (typeof res.totalBytesWritten === "number") downloadBytes = res.totalBytesWritten
  if (typeof res.totalBytesExpectedToWrite === "number") downloadTotal = res.totalBytesExpectedToWrite
  const written = res.totalBytesWritten
  if (typeof written !== "number") return
  const now = Date.now()
  if (speedStamp <= 0) {
    speedStamp = now
    speedBytes = written
    return
  }
  const dt = (now - speedStamp) / 1000
  if (dt < 0.3) return
  const instant = Math.max(0, written - speedBytes) / dt
  downloadSpeed = downloadSpeed > 0 ? downloadSpeed * 0.6 + instant * 0.4 : instant
  speedStamp = now
  speedBytes = written
}

function formatBytes(bytes: number) {
  if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  if (bytes >= 1024) return Math.round(bytes / 1024) + " KB"
  return Math.round(bytes) + " B"
}

function formatSpeed(bytesPerSec: number) {
  if (bytesPerSec <= 0) return ""
  if (bytesPerSec >= 1024 * 1024) return (bytesPerSec / (1024 * 1024)).toFixed(1) + " MB/s"
  if (bytesPerSec >= 1024) return Math.round(bytesPerSec / 1024) + " KB/s"
  return Math.round(bytesPerSec) + " B/s"
}

function downloadCaption() {
  const amount = downloadTotal > 0 ? formatBytes(downloadBytes) + " / " + formatBytes(downloadTotal) : ""
  const speed = formatSpeed(downloadSpeed)
  return [amount, speed].filter(Boolean).join("  ")
}

function loadAssets(name: string) {
  resetDownloadMeter()
  const task = wx.loadSubpackage({
    name,
    success() {
      loadImages()
    },
    fail(err) {
      if (name === "package-assets") {
        loadAssets("package-assets/")
        return
      }
      status = err.errMsg || "资源分包加载失败"
      drawLoading()
    },
  })
  task?.onProgressUpdate?.((res) => {
    noteDownload(res)
    if (!booted) drawLoading()
  })
}

let tilesReady = false

function loadImages() {
  const entries = Object.entries(__ASSET_PACK__)
  if (!entries.length) {
    finishTiles()
    return
  }
  let pending = entries.length
  const timer = setTimeout(finishTiles, 8000)
  const done = () => {
    pending -= 1
    if (pending > 0) return
    clearTimeout(timer)
    finishTiles()
  }
  for (const [file, packed] of entries) {
    const image = wx.createImage()
    image.onload = done
    image.onerror = done
    image.src = assetUrl(packed)
    images.set(file, image)
  }
}

function finishTiles() {
  if (tilesReady) return
  tilesReady = true
  try {
    const family = wx.loadFont(assetUrl("fonts/BraveGates.ttf"))
    if (family) {
      FONT = `"${family}", "Microsoft YaHei", "PingFang SC", sans-serif`
    }
  } catch {
    // 字体只在主包白名单内可加载，失败时继续用系统字体。
  }
  progress = 100
  createRoot(startGame)
  loadAudio("package-audio")
}

function loadAudio(name: string) {
  audioDownloading = true
  resetDownloadMeter()
  const task = wx.loadSubpackage({
    name,
    success() {
      audioDownloading = false
      preloadSounds()
    },
    fail() {
      if (name === "package-audio") loadAudio("package-audio/")
      else audioDownloading = false
    },
  })
  task?.onProgressUpdate?.(noteDownload)
}

function startGame() {
  globalState = createGlobalState()
  run = createRunState()
  deck = createDeckState()
  game = createGameState({ id: () => `${run.runId}-${run.round}` })
  tiles = createTileState({
    id: `${run.runId}-${run.round}`,
    deck: deck.all,
  })
  bindVolumes(
    () => globalState.soundVolume,
    () => globalState.musicVolume,
  )
  booted = true
  setInterval(() => {
    if (run.stage !== "game" || game.pause || game.endCondition) return
    game.time += 1
  }, 1000)
  watchBoardEffects()
  requestAnimationFrame(frame)
}

function frame() {
  try {
    syncMusicVolume()
    draw()
  } catch (error) {
    status = error instanceof Error ? error.message : String(error)
    drawLoading()
  }
  requestAnimationFrame(frame)
}

function resize() {
  const info = wx.getSystemInfoSync()
  viewW = info.windowWidth
  viewH = info.windowHeight
  dpr = Math.min(2, info.pixelRatio || 1)
  coverKey = ""
  tileBlocks.clear()
  devtools = info.platform === "devtools"
  const area = info.safeArea
  if (area) {
    safeTop = Math.max(0, area.top)
    safeLeft = Math.max(0, area.left)
    safeRight = Math.max(0, viewW - area.right)
    safeBottom = Math.max(0, viewH - area.bottom)
  } else {
    safeTop = 0
    safeLeft = 0
    safeRight = 0
    safeBottom = 0
  }
  canvas.width = Math.floor(viewW * dpr)
  canvas.height = Math.floor(viewH * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function frameBox(): Box {
  const x = Math.max(12, safeLeft)
  const y = Math.max(12, safeTop)
  const right = Math.max(12, safeRight)
  const bottom = Math.max(12, safeBottom)
  return {
    x,
    y,
    w: Math.max(80, viewW - x - right),
    h: Math.max(80, viewH - y - bottom),
  }
}

function sheet(maxWidth = 480): Box {
  const area = frameBox()
  const w = Math.min(area.w, maxWidth)
  return { x: area.x + (area.w - w) / 2, y: area.y, w, h: area.h }
}

function grid(count: number, box: Box, gap: number, cols: number): Box[] {
  const columns = Math.max(1, Math.min(count, cols))
  const rows = Math.ceil(count / columns)
  const cellW = (box.w - gap * (columns - 1)) / columns
  const cellH = (box.h - gap * (rows - 1)) / rows
  const cells: Box[] = []
  for (let index = 0; index < count; index++) {
    const col = index % columns
    const row = Math.floor(index / columns)
    cells.push({
      x: box.x + col * (cellW + gap),
      y: box.y + row * (cellH + gap),
      w: cellW,
      h: cellH,
    })
  }
  return cells
}

function spreadButtons(
  items: { label: string; onTap: () => void; fill: string }[],
  box: Box,
) {
  if (!items.length || box.w <= 0 || box.h <= 0) return
  const gap = 8
  const w = (box.w - gap * (items.length - 1)) / items.length
  items.forEach((item, index) => {
    button(box.x + index * (w + gap), box.y, Math.max(1, w), box.h, item.label, item.onTap, item.fill)
  })
}

function drawLoading() {
  ctx.fillStyle = "#f6f1e6"
  ctx.fillRect(0, 0, viewW, viewH)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `28px ${FONT}`
  ctx.fillText("消除屋", viewW / 2, viewH / 2 - 36)
  ctx.font = `18px ${FONT}`
  ctx.fillText(status, viewW / 2, viewH / 2 + 8)
  ctx.fillStyle = "#e4d3b4"
  const barW = Math.min(240, Math.max(80, viewW - 48))
  roundRect(ctx, (viewW - barW) / 2, viewH / 2 + 40, barW, 10, 5)
  ctx.fill()
  ctx.fillStyle = "#3b6ea5"
  roundRect(
    ctx,
    (viewW - barW) / 2,
    viewH / 2 + 40,
    barW * Math.max(0, Math.min(1, progress / 100)),
    10,
    5,
  )
  ctx.fill()
  const caption = downloadCaption()
  if (!caption) return
  ctx.fillStyle = "#6b5b45"
  ctx.font = `14px ${FONT}`
  ctx.fillText(caption, viewW / 2, viewH / 2 + 68, barW)
}

function drawAudioSpeed() {
  const caption = downloadCaption()
  if (!caption) return
  const label = "音效 " + caption
  const y = viewH - Math.max(16, safeBottom) - 18
  ctx.font = `14px ${FONT}`
  const width = Math.min(viewW - 32, ctx.measureText(label).width + 20)
  ctx.fillStyle = "rgba(18,12,8,0.72)"
  roundRect(ctx, (viewW - width) / 2, y - 12, width, 24, 8)
  ctx.fill()
  ctx.fillStyle = "#fffaf3"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(label, viewW / 2, y, width - 16)
}

function draw() {
  hits = []
  boardCache = null
  deckView = null
  helpView = null
  tutorialHighlight = null
  tutorialReplay = null
  const playing = view === "play" && run.stage === "game" && !game.endCondition
  const song = playing ? "game" : "music"
  playMusic(song)
  drawCover(view === "play" ? backgroundFile() : "backgrounds/0.webp")
  if (view === "home") drawHome()
  else if (view === "help") drawHelp()
  else if (view === "settings") drawSettings()
  else if (view === "rank") drawRank()
  else if (view === "new") drawNewRun()
  else drawPlay()
  if (audioDownloading) drawAudioSpeed()
}

function paintImage(
  image: WechatMinigame.Image | undefined,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
) {
  if (!image || image.width <= 0 || image.height <= 0 || dw <= 0 || dh <= 0) return
  if (devtools) {
    ctx.drawImage(image as unknown as CanvasImageSource, dx, dy, dw, dh)
    return
  }
  ctx.drawImage(
    image as unknown as CanvasImageSource,
    0,
    0,
    image.width,
    image.height,
    dx,
    dy,
    dw,
    dh,
  )
}

const BOARD_BACKGROUNDS = 6
let chosenBackground: number | null = null

function backgroundIndex() {
  if (chosenBackground != null) return chosenBackground
  const rnd = new Rand(`${run.runId}-${run.round}`)
  return Math.floor(rnd.next() * BOARD_BACKGROUNDS)
}

function backgroundFile() {
  return `backgrounds/${backgroundIndex()}.webp`
}

function cycleBoardBackground() {
  chosenBackground = (backgroundIndex() + 1) % BOARD_BACKGROUNDS
  play("click")
}

function drawBackgroundButton(x: number, y: number, w: number, h: number) {
  if (w < 44 || h < 24) return
  if (boardTutorialLines().length || game.endCondition) return
  button(x, y, w, h, text().common.background, cycleBoardBackground, "#2c5f8a")
}

let coverCanvas: WechatMinigame.Canvas | null = null
let coverKey = ""
let coverFailed = false

function drawCover(file: string) {
  const image = images.get(file)
  if (!image?.width) {
    ctx.fillStyle = "#f4efe4"
    ctx.fillRect(0, 0, viewW, viewH)
    return
  }
  const shade = backgroundShade()
  const key = [file, image.width, viewW, viewH, shade, dpr].join("|")
  if (coverKey !== key && !coverFailed) {
    if (!coverCanvas || coverCanvas === canvas) {
      const next = wx.createCanvas()
      if (next === canvas) coverFailed = true
      else coverCanvas = next
    }
    if (coverCanvas && coverCanvas !== canvas) {
      coverCanvas.width = Math.max(1, Math.floor(viewW * dpr))
      coverCanvas.height = Math.max(1, Math.floor(viewH * dpr))
      const saved = ctx
      try {
        ctx = coverCanvas.getContext("2d")
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        paintCover(image, shade)
        coverKey = key
      } finally {
        ctx = saved
      }
    }
  }
  if (coverCanvas && coverKey === key) {
    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.drawImage(coverCanvas as unknown as CanvasImageSource, 0, 0)
    ctx.restore()
    return
  }
  paintCover(image, shade)
}

function paintCover(image: WechatMinigame.Image, shade: number) {
  const scale = Math.max(viewW / image.width, viewH / image.height)
  const w = image.width * scale
  const h = image.height * scale
  paintImage(image, (viewW - w) / 2, (viewH - h) / 2, w, h)
  if (shade <= 0) return
  ctx.fillStyle = `rgba(12,8,6,${shade})`
  ctx.fillRect(0, 0, viewW, viewH)
}

function backgroundShade() {
  const value = globalState?.backgroundShade
  if (typeof value !== "number" || Number.isNaN(value)) return 0.42
  return Math.min(1, Math.max(0, value))
}

function drawHome() {
  const box = sheet(420)
  panel(box.x, box.y, box.w, box.h)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `48px ${FONT}`
  ctx.fillText("消除屋", box.x + box.w / 2, box.y + box.h * 0.16, box.w - 32)
  const copy = text()
  const buttonH = Math.min(64, Math.max(44, box.h * 0.1))
  const buttonW = box.w - 48
  const x = box.x + 24
  const y0 = box.y + box.h * 0.3
  const gap = Math.min(buttonH + 18, (box.h * 0.52) / 3)
  menuButton(copy.common.play, "tiles/dragonr.webp", x, y0, buttonW, buttonH, "#9c3b32", () => {
    view = "play"
    play("click")
  })
  menuButton(copy.common.help, "tiles/dragonb.webp", x, y0 + gap, buttonW, buttonH, "#2c80ef", () => {
    helpStep = 0
    view = "help"
    play("click")
  })
  menuButton(copy.settings.title, "tiles/dragong.webp", x, y0 + gap * 2, buttonW, buttonH, "#3b9a36", () => {
    view = "settings"
    play("click")
  })
}

function standing() {
  const cleared = run.stage === "game" ? run.round - 1 : run.round
  return { round: Math.max(0, cleared), points: Math.max(0, run.totalPoints) }
}

function openRank() {
  const board = loadBoard()
  rankName = board.name
  rankDraft = board.name
  rankEntries = board.entries
  view = "rank"
  if (!rankName) showRankKeyboard()
  else rankEntries = publishScore(rankName, standing().round, standing().points).entries
  play("click")
}

function showRankKeyboard() {
  rankKeyboard = true
  wx.showKeyboard?.({ defaultValue: rankDraft, maxLength: 12, confirmType: "done" })
}

function hideRankKeyboard() {
  if (!rankKeyboard) return
  rankKeyboard = false
  wx.hideKeyboard?.()
}

function commitRankName(value: string) {
  const name = value.trim().slice(0, 12)
  if (!name) return
  rankName = name
  rankDraft = name
  hideRankKeyboard()
  rankEntries = publishScore(name, standing().round, standing().points).entries
  play("click")
}

function closeRank() {
  hideRankKeyboard()
  view = "home"
  play("click")
}

function drawRank() {
  const copy = text()
  const box = sheet(480)
  panel(box.x, box.y, box.w, box.h)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `32px ${FONT}`
  ctx.fillText(copy.leaderboard.title, box.x + box.w / 2, box.y + 40, box.w - 32)
  if (!rankName) drawRankName(box)
  else drawRankList(box)
  const bw = Math.min(240, box.w - 48)
  button(box.x + (box.w - bw) / 2, box.y + box.h - 72, bw, 48, copy.common.close, closeRank, "#4c4635")
}

function drawRankName(box: Box) {
  const copy = text()
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `20px ${FONT}`
  ctx.fillText(copy.leaderboard.prompt, box.x + box.w / 2, box.y + box.h * 0.28, box.w - 48)
  const field = { x: box.x + 32, y: box.y + box.h * 0.36, w: box.w - 64, h: 52 }
  ctx.fillStyle = "#fffaf3"
  roundRect(ctx, field.x, field.y, field.w, field.h, 12)
  ctx.fill()
  ctx.strokeStyle = "#8a5a2c"
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.fillStyle = rankDraft ? "#3a2a1a" : "#b3ad9b"
  ctx.font = `22px ${FONT}`
  ctx.fillText(rankDraft || copy.leaderboard.prompt, field.x + field.w / 2, field.y + field.h / 2, field.w - 24)
  hits.push({ ...field, onTap: showRankKeyboard })
  const bw = Math.min(240, box.w - 48)
  button(box.x + (box.w - bw) / 2, field.y + 76, bw, 48, copy.leaderboard.confirm, () => {
    commitRankName(rankDraft)
  }, "#3b9a36")
}

function drawRankList(box: Box) {
  const copy = text()
  if (!rankEntries.length) {
    ctx.fillStyle = "#3a2a1a"
    ctx.textAlign = "center"
    ctx.font = `20px ${FONT}`
    ctx.fillText(copy.leaderboard.empty, box.x + box.w / 2, box.y + box.h * 0.45, box.w - 48)
    return
  }
  const rowH = 48
  const top = box.y + 72
  const bottom = box.y + box.h - 88
  rankEntries.forEach((entry, index) => {
    const y = top + index * (rowH + 8)
    if (y + rowH > bottom) return
    const mine = entry.name === rankName
    ctx.fillStyle = mine ? "rgba(59,154,54,0.18)" : "rgba(255,250,243,0.72)"
    roundRect(ctx, box.x + 20, y, box.w - 40, rowH, 10)
    ctx.fill()
    ctx.fillStyle = "#3a2a1a"
    ctx.textAlign = "left"
    ctx.textBaseline = "middle"
    ctx.font = `18px ${FONT}`
    ctx.fillText(`${index + 1}`, box.x + 32, y + rowH / 2)
    ctx.fillText(entry.name, box.x + 64, y + rowH / 2, box.w * 0.34)
    ctx.textAlign = "right"
    const progress = entry.round > 0 ? roundTitle(entry.round) : copy.leaderboard.unranked
    ctx.font = `14px ${FONT}`
    ctx.fillText(progress, box.x + box.w - 32, y + 16, box.w * 0.42)
    ctx.font = `16px ${FONT}`
    ctx.fillText(fill(copy.leaderboard.points, { points: entry.points }), box.x + box.w - 32, y + 34, box.w * 0.42)
  })
}

function menuButton(
  label: string,
  icon: string,
  x: number,
  y: number,
  w: number,
  h: number,
  fillColor: string,
  onTap: () => void,
) {
  button(x, y, w, h, label, onTap, fillColor)
  const image = images.get(icon)
  const iconH = Math.min(44, h - 12)
  const iconW = iconH * (30 / 44)
  if (image?.width) paintImage(image, x + 14, y + (h - iconH) / 2, iconW, iconH)
}

function drawHelp() {
  const copy = text()
  const steps = ["tiles", "board", "shop", "materials"] as const
  if (helpShown !== helpStep) {
    helpShown = helpStep
    helpAt = performance.now()
    helpScroll = 0
  }
  drawRewardPaper()
  const area = frameBox()
  drawHueButton(area.x, area.y, 108, 40, `× ${copy.common.close}`, "dot", () => {
    view = "home"
    play("click")
  })
  const stage = steps[helpStep] ?? "tiles"
  const titleMotion = revealMotion(helpAt, 400, -28)
  ctx.save()
  ctx.globalAlpha *= titleMotion.alpha
  ctx.fillStyle = getHueColor("dot")("40")
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `32px ${FONT}`
  ctx.fillText(copy.tutorial.stages[stage], area.x + area.w / 2, area.y + 66 + titleMotion.y, area.w - 24)
  ctx.restore()
  const content = { x: area.x, y: area.y + 92, w: area.w, h: Math.max(40, area.h - 148) }
  helpView = content
  ctx.save()
  ctx.beginPath()
  ctx.rect(content.x, content.y, content.w, content.h)
  ctx.clip()
  const contentH = drawHelpBody(stage, content.x + 8, content.y - helpScroll, content.w - 16)
  ctx.restore()
  helpScrollMax = Math.max(0, contentH - content.h)
  helpScroll = Math.min(helpScroll, helpScrollMax)
  if (helpScrollMax > 0) {
    const thumbH = Math.max(28, content.h * (content.h / contentH))
    const thumbY = content.y + (content.h - thumbH) * (helpScroll / helpScrollMax)
    ctx.fillStyle = hueAlpha(getHueColor("dot")("30"), 0.45)
    roundRect(ctx, content.x + content.w - 4, thumbY, 3, thumbH, 2)
    ctx.fill()
  }
  const btnW = Math.min(112, (area.w - 16) / 2)
  const btnY = area.y + area.h - 40
  drawHueButton(area.x + area.w - btnW * 2 - 8, btnY, btnW, 40, `‹ ${copy.common.prev}`, "dot", () => {
    helpStep = Math.max(0, helpStep - 1)
    play("click")
  }, helpStep === 0)
  drawHueButton(area.x + area.w - btnW, btnY, btnW, 40, `${copy.common.next} ›`, "dot", () => {
    helpStep = Math.min(steps.length - 1, helpStep + 1)
    play("click")
  }, helpStep >= steps.length - 1)
}

function drawHelpBody(stage: "tiles" | "board" | "shop" | "materials", x: number, y: number, w: number) {
  if (stage === "tiles") return drawHelpTiles(x, y, w)
  if (stage === "board") return drawHelpBoard(x, y, w)
  if (stage === "shop") return drawHelpShop(x, y, w)
  return drawHelpMaterials(x, y, w)
}

function drawHelpBlock(index: number, y: number, paint: () => number) {
  const motion = revealMotion(helpAt + 50 + index * 50, 400, -16)
  ctx.save()
  ctx.globalAlpha *= motion.alpha
  ctx.translate(0, motion.y)
  const height = paint()
  ctx.restore()
  return height
}

function drawHelpTiles(x: number, y: number, w: number) {
  const copy = text().tutorial
  let cursor = y
  cursor += drawHelpBlock(0, cursor, () => drawHelpParagraph(copy.tiles1, x, cursor, w)) + 16
  cursor += drawHelpBlock(1, cursor, () => {
    const textH = drawHelpParagraph(copy.tiles2, x, cursor, w)
    return textH + 8 + drawHelpPair(x, cursor + textH + 8, w, "bam8", "bam8")
  }) + 16
  cursor += drawHelpBlock(2, cursor, () => {
    const textH = drawHelpParagraph(copy.tiles3, x, cursor, w)
    return textH + 8 + drawHelpFreeDiagram(x, cursor + textH + 8, w)
  }) + 16
  cursor += drawHelpBlock(3, cursor, () => {
    const textH = drawHelpParagraph(copy.tiles4, x, cursor, w)
    return textH + 8 + drawHelpScoreRow(x, cursor + textH + 8, w, copy.tiles5)
  })
  return cursor - y
}

function drawHelpBoard(x: number, y: number, w: number) {
  const copy = text().tutorial
  let cursor = y
  const sections = [copy.board1, copy.board2, copy.board3]
  sections.forEach((source, index) => {
    cursor += drawHelpBlock(index, cursor, () => {
      const textH = drawHelpParagraph(source, x, cursor, w)
      const statY = cursor + textH + 8
      if (index === 0) {
        const col = Math.min(120, (w - 12) / 2)
        drawStat(x + (w - col * 2 - 12) / 2, statY, col, text().common.points, "100", "bam", "help-points")
        drawStat(x + (w - col * 2 - 12) / 2 + col + 12, statY, col, text().common.penalty, "100", "black", "help-time")
      } else if (index === 1) {
        const col = Math.min(120, w)
        drawStat(x + (w - col) / 2, statY, col, text().common.coins, "3", "crack", "help-coins")
      } else {
        const col = Math.min(120, w)
        drawStat(x + (w - col) / 2, statY, col, text().common.moves, "4", "dot", "help-moves")
      }
      return textH + 8 + 50
    }) + 18
  })
  return cursor - y
}

function drawHelpShop(x: number, y: number, w: number) {
  const copy = text().tutorial
  let cursor = y
  cursor += drawHelpBlock(0, cursor, () => {
    const textH = drawHelpParagraph(copy.shop1, x, cursor, w)
    const tileW = 40
    const rowY = cursor + textH + 8
    const gap = 28
    const itemW = tileW + 8
    const left = x + (w - itemW * 2 - gap) / 2
    const rowH = drawHelpOffer("bam1", 3, left, rowY, tileW)
    drawHelpOffer("dragonr", 3, left + itemW + gap, rowY, tileW)
    return textH + 8 + rowH
  }) + 16
  cursor += drawHelpBlock(1, cursor, () => {
    const textH = drawHelpParagraph(copy.shop2, x, cursor, w)
    return textH + 8 + drawHelpAction("dice", "bam", x, cursor + textH + 8, w)
  }) + 16
  cursor += drawHelpBlock(2, cursor, () => {
    const textH = drawHelpParagraph(copy.shop3, x, cursor, w)
    return textH + 8 + drawHelpAction("snow", "dot", x, cursor + textH + 8, w)
  })
  return cursor - y
}

function drawHelpMaterials(x: number, y: number, w: number) {
  const copy = text()
  let cursor = y
  cursor += drawHelpBlock(0, cursor, () => drawHelpParagraph(copy.tutorial.material1, x, cursor, w)) + 12
  const rows: [keyof typeof copy.color, string, ReturnType<typeof getMaterial>, ReturnType<typeof getMaterial>][] = [
    ["b", "dot1", "topaz", "sapphire"],
    ["g", "dot1", "jade", "emerald"],
    ["r", "dot1", "garnet", "ruby"],
    ["k", "windw", "quartz", "obsidian"],
  ]
  rows.forEach((row, index) => {
    cursor += drawHelpBlock(index + 1, cursor, () => drawHelpMaterial(x, cursor, w, row[0], row[1], row[2], row[3])) + 10
  })
  return cursor - y
}

function drawHelpMaterial(
  x: number,
  y: number,
  w: number,
  color: "r" | "g" | "b" | "k",
  cardId: string,
  first: ReturnType<typeof getMaterial>,
  second: ReturnType<typeof getMaterial>,
) {
  const copy = text()
  const hue = hueFromColor(color)
  const tileW = 26
  const tileH = tileW * TILE_RATIO
  const textH = 18 + 4 + 36
  const h = Math.max(tileH, textH) + 20
  ctx.fillStyle = hueAlpha(getHueColor(hue)("60"), 0.2)
  roundRect(ctx, x, y, w, h, 8)
  ctx.fill()
  ctx.fillStyle = getHueColor(hue)("40")
  ctx.textAlign = "left"
  ctx.textBaseline = "top"
  ctx.font = `18px ${FONT}`
  ctx.fillText(copy.color[color], x + 12, y + 10, w * 0.45)
  drawHelpParagraph(copy.tutorial.material[color], x + 12, y + 32, w - tileW * 3 - 36, 14)
  const tilesX = x + w - 12 - tileW * 3 - 12
  const tileY = y + (h - tileH) / 2
  ;(["bone", first, second] as const).forEach((material, index) => {
    drawHelpTile(cardId, tilesX + index * (tileW + 6), tileY, tileW, material, 5)
  })
  return h
}

function drawHelpParagraph(source: string, x: number, y: number, w: number, size = 16) {
  ctx.font = `${size}px ${FONT}`
  ctx.textAlign = "left"
  ctx.textBaseline = "top"
  const lines = wrapTutorial(tutorialPieces(source), w)
  const lineH = size * 1.35
  lines.forEach((line, index) => {
    let cursor = x
    for (const piece of line.pieces) {
      ctx.fillStyle = piece.hue ? getHueColor(piece.hue)("40") : getHueColor("dot")("30")
      ctx.fillText(piece.text, cursor, y + index * lineH)
      cursor += ctx.measureText(piece.text).width
    }
  })
  return Math.max(lineH, lines.length * lineH)
}

function drawHelpTile(
  cardId: string,
  x: number,
  y: number,
  width: number,
  material: ReturnType<typeof getMaterial> = "bone",
  rotate = 0,
  highlight = false,
) {
  const height = width * TILE_RATIO
  ctx.save()
  ctx.translate(x + width / 2, y + height / 2)
  ctx.rotate((rotate * Math.PI) / 180)
  drawLooseTile(cardId, -width / 2, -height / 2, width, material)
  if (highlight) {
    ctx.globalAlpha = 0.4
    ctx.fillStyle = getHueColor("bam")("60")
    roundRect(ctx, -width / 2, -height / 2, width, height, Math.max(2, width / 10))
    ctx.fill()
  }
  ctx.restore()
}

function drawHelpPair(x: number, y: number, w: number, left: string, right: string) {
  const tileW = 36
  const gap = 14
  const origin = x + (w - tileW * 2 - gap) / 2
  drawHelpTile(left, origin, y, tileW, "bone", -10)
  drawHelpTile(right, origin + tileW + gap, y, tileW, "bone", 7)
  return tileW * TILE_RATIO
}

function drawHelpFreeDiagram(x: number, y: number, w: number) {
  const tileW = Math.min(34, (w - 8) / 4)
  const tileH = tileW * TILE_RATIO
  const left = x + (w - tileW * 4) / 2
  const top: [string, boolean][] = [["dot6", true], ["crack2", false], ["crack2", false], ["dot6", true]]
  top.forEach(([cardId, highlight], index) => drawHelpTile(cardId, left + index * tileW, y, tileW, "bone", 0, highlight))
  const rowY = y + tileH
  ;([["dot1", true], ["bam7", false], ["crack8", false]] as [string, boolean][]).forEach(([cardId, highlight], index) => {
    drawHelpTile(cardId, left + index * tileW, rowY, tileW, "bone", 0, highlight)
  })
  const side = tileH / 10
  drawHelpTile("dot1", left + tileW * 3 - (tileW * 1.5 - side), rowY - (tileW - side), tileW, "bone", 0, true)
  return tileH * 2
}

function drawHelpScoreRow(x: number, y: number, w: number, label: string) {
  const tileW = 36
  const gap = 12
  const textW = 72
  const origin = x + (w - tileW * 2 - gap * 2 - textW) / 2
  drawHelpTile("dot1", origin, y, tileW, "bone", -10)
  drawHelpTile("dot1", origin + tileW + gap, y, tileW, "bone", 7)
  ctx.fillStyle = getHueColor("dot")("40")
  ctx.textAlign = "left"
  ctx.textBaseline = "middle"
  ctx.font = `20px ${FONT}`
  ctx.fillText(label, origin + tileW * 2 + gap * 2, y + (tileW * TILE_RATIO) / 2)
  return tileW * TILE_RATIO
}

function drawHelpOffer(cardId: string, cost: number, x: number, y: number, tileW: number) {
  const tileH = tileW * TILE_RATIO
  const side = tileH / 10
  ctx.save()
  ctx.translate(x + tileW / 2, y + tileH / 2)
  ctx.rotate((-4 * Math.PI) / 180)
  drawTilePair(cardId, -tileW / 2, -tileH / 2, tileW)
  ctx.restore()
  const label = `$${cost}`
  ctx.font = `13px ${FONT}`
  const pillW = Math.max(28, ctx.measureText(label).width + 14)
  drawCoinsPill(x + (tileW + side - pillW) / 2, y + tileH + side + 6, label)
  return tileH + side + 26
}

function drawHelpAction(kind: "dice" | "snow", hue: AccentHue, x: number, y: number, w: number) {
  const tileW = 40
  const tileH = tileW * TILE_RATIO
  const left = x + (w - tileW) / 2
  drawShopIcon(left, y, tileW, tileH, hue, kind)
  ctx.font = `13px ${FONT}`
  const pillW = Math.max(28, ctx.measureText("$0").width + 14)
  drawCoinsPill(x + (w - pillW) / 2, y + tileH + 8, "$0")
  return tileH + 28
}

function drawHueButton(
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  hue: AccentHue,
  onTap: () => void,
  disabled = false,
) {
  const shade = getHueColor(hue)
  ctx.save()
  ctx.globalAlpha *= disabled ? 0.35 : 1
  const gradient = ctx.createLinearGradient(x, y, x, y + h)
  gradient.addColorStop(0, hueAlpha(shade("50"), 0.7))
  gradient.addColorStop(1, hueAlpha(shade("40"), 0.95))
  ctx.fillStyle = gradient
  roundRect(ctx, x, y, w, h, 12)
  ctx.fill()
  ctx.strokeStyle = shade("30")
  ctx.lineWidth = 1
  ctx.stroke()
  ctx.fillStyle = shade("90")
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `16px ${FONT}`
  ctx.fillText(label, x + w / 2, y + h / 2, w - 12)
  ctx.restore()
  if (!disabled) hits.push({ x, y, w, h, onTap })
}

function drawSettings() {
  const copy = text()
  const box = sheet(480)
  panel(box.x, box.y, box.w, box.h)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `32px ${FONT}`
  ctx.fillText(copy.settings.title, box.x + box.w / 2, box.y + 40, box.w - 32)
  const row = { x: box.x + 20, w: box.w - 40 }
  volumeRow(copy.settings.soundVolume, box.y + box.h * 0.28, globalState.soundVolume, (value) => {
    globalState.soundVolume = value
    play("click2")
  }, row)
  volumeRow(copy.settings.musicVolume, box.y + box.h * 0.38, globalState.musicVolume, (value) => {
    globalState.musicVolume = value
  }, row)
  volumeRow(copy.settings.background, box.y + box.h * 0.52, backgroundShade(), (value) => {
    globalState.backgroundShade = value
  }, row)
  const locale = resolveLocale(globalState.locale)
  const localeLabel = locale === "zh" ? "中文" : "English"
  button(row.x, box.y + box.h * 0.66, row.w, 52, `${copy.settings.language}：${localeLabel}`, () => {
    const order = ["zh", "en"] as const
    const next = order[(order.indexOf(locale) + 1) % order.length] ?? "zh"
    globalState.locale = next
    play("click")
  }, "#2c80ef")
  button(row.x, box.y + box.h - 72, row.w, 52, copy.common.close, () => {
    view = "home"
    play("click")
  }, "#4c4635")
}

function volumeRow(
  label: string,
  y: number,
  value: number,
  onChange: (value: number) => void,
  row: { x: number; w: number },
) {
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "left"
  ctx.textBaseline = "middle"
  ctx.font = `20px ${FONT}`
  ctx.fillText(`${label}  ${Math.round(value * 100)}`, row.x, y, Math.max(20, row.w - 116))
  button(row.x + row.w - 108, y - 20, 48, 40, "-", () => {
    onChange(Math.max(0, Math.round((value - 0.1) * 10) / 10))
  }, "#4c4635")
  button(row.x + row.w - 52, y - 20, 48, 40, "+", () => {
    onChange(Math.min(1, Math.round((value + 0.1) * 10) / 10))
  }, "#3b9a36")
}

function drawNewRun() {
  const copy = text()
  const box = frameBox()
  panel(box.x, box.y, box.w, box.h)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `32px ${FONT}`
  ctx.fillText(copy.newRun.title, box.x + box.w / 2, box.y + 36, box.w - 32)
  const choices = [
    [copy.newRun.tutorial.title, copy.newRun.tutorial.description, TUTORIAL_SEED, "#4c4635"],
    [copy.newRun.gentle.title, copy.newRun.gentle.description, `E-${nanoid()}`, "#3b9a36"],
    [copy.newRun.challenging.title, copy.newRun.challenging.description, `M-${nanoid()}`, "#2c80ef"],
    [copy.newRun.hardcore.title, copy.newRun.hardcore.description, `H-${nanoid()}`, "#9c3b32"],
  ] as const
  const list = { x: box.x + 16, y: box.y + 64, w: box.w - 32, h: box.h - 144 }
  const cols = list.h >= list.w ? 1 : 4
  const cards = grid(choices.length, list, 10, cols)
  choices.forEach((choice, index) => {
    const card = cards[index]!
    button(card.x, card.y, card.w, card.h, "", () => beginRun(choice[2]), choice[3])
    wrapText(choice[0], card.x + 12, card.y + 16, card.w - 24, 26, "20px", "#fffaf3")
    wrapText(choice[1], card.x + 12, card.y + Math.min(78, card.h * 0.42), card.w - 24, 20, "15px", "#fffaf3")
  })
  button(box.x + 16, box.y + box.h - 64, Math.min(140, box.w - 32), 48, copy.common.close, () => {
    view = "home"
    play("click")
  }, "#4c4635")
}

function beginRun(seed: string) {
  batch(() => {
    setMutable(run, initialRunState(seed))
    initializeDeckState(deck)
    const key = `${run.runId}-${run.round}`
    initializeTileState(key, deck.all, tiles)
    setMutable(game, initialGameState(key))
  })
  upgradeItem = null
  rewardKey = ""
  sandboxKey = ""
  view = "play"
  play("click")
}

function drawPlay() {
  if (run.stage === "intro") {
    drawIntro()
    return
  }
  if (run.stage === "reward") {
    drawReward()
    return
  }
  if (run.stage === "shop") {
    drawShop()
    return
  }
  if (run.stage === "end") {
    drawEnd()
    return
  }
  advanceBoardTutorial()
  updateShake()
  drawBoard()
  drawComboBanner()
  drawHud()
  if (!game.endCondition) drawBoardTutorial()
  if (game.endCondition) drawGameOver()
}

function drawIntro() {
  const copy = text()
  const box = sheet(520)
  panel(box.x, box.y, box.w, box.h)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `36px ${FONT}`
  ctx.fillText(copy.mode.title, box.x + box.w / 2, box.y + 48, box.w - 32)
  wrapText(
    [copy.intro.goal, copy.intro.difficulty, copy.intro.upgrade].join("\n"),
    box.x + 24,
    box.y + 88,
    box.w - 48,
    32,
    "20px",
  )
  const bw = Math.min(240, box.w - 48)
  button(box.x + (box.w - bw) / 2, box.y + box.h - 88, bw, 56, copy.intro.start, () => {
    run.difficulty = "medium"
    run.stage = "game"
    play("click")
  }, "#2c80ef")
}

function advanceBoardTutorial() {
  if (game.tutorialStep == null) return
  const deleted = tiles.filterBy({ deleted: true }).length
  const step = game.tutorialStep
  if ((step === 3 && deleted > 0) || (step === 4 && deleted > 10)) {
    game.tutorialStep = step + 1
  }
}

function boardTutorialLines() {
  const copy = text().tutorial
  const step = game.tutorialStep
  if (step === 1) return [copy.tiles1]
  if (step === 2) return [copy.tiles2, copy.tiles3]
  if (step === 5) return [copy.board1]
  if (step === 6) return [copy.board2, copy.board3]
  if (step === 7) return [copy.board4, copy.board5]
  return []
}

function drawBoardTutorial() {
  const lines = boardTutorialLines()
  if (!lines.length) return
  drawTutorialWash(`board-${game.tutorialStep}`, lines, () => {
    game.tutorialStep = (game.tutorialStep ?? 0) + 1
  })
}

const TOP_CHROME = 56
const BOTTOM_CHROME = 116
const SIDE_CHROME = 156
const STAT_ANIM = 200
const statAnims = new Map<string, { value: string; at: number }>()

function leaveBoard() {
  view = "home"
  play("click")
}

function moveUrgency() {
  const pairs = countMoves()
  const alive = tiles.filterBy({ deleted: false }).length
  if (alive <= 6) return "normal" as const
  if (pairs <= 1) return "urgent" as const
  if (pairs <= 2) return "moderate" as const
  if (pairs <= 3) return "mild" as const
  return "normal" as const
}

function statClock(key: string, value: string) {
  const now = performance.now()
  const prev = statAnims.get(key)
  if (!prev || prev.value !== value) {
    statAnims.set(key, { value, at: now })
    return now
  }
  return prev.at
}

function bounceEase(t: number) {
  const stops: [number, number][] = [
    [0, 0],
    [0.255, 0.417],
    [0.494, 0.867],
    [0.577, 1],
    [0.651, 0.925],
    [0.686, 0.908],
    [0.722, 0.902],
    [0.782, 0.916],
    [0.921, 0.988],
    [1, 1],
  ]
  const u = Math.min(1, Math.max(0, t))
  for (let i = 1; i < stops.length; i++) {
    const [x0, y0] = stops[i - 1]!
    const [x1, y1] = stops[i]!
    if (u <= x1) return y0 + ((y1 - y0) * (u - x0)) / (x1 - x0)
  }
  return 1
}

function easeInOut(t: number) {
  const u = Math.min(1, Math.max(0, t))
  return u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2
}

function drawHud() {
  const metrics = boardMetrics()
  if (metrics.axis === "vertical" && metrics.top && metrics.bottom) {
    drawCornerHud(metrics.top, metrics.bottom)
    return
  }
  if (metrics.sideBar) drawSideStats(metrics.sideBar)
}

function drawCornerHud(top: Box, bottom: Box) {
  const copy = text()
  const round = getRoundFor(run)
  const btnH = Math.min(36, Math.max(28, top.h - 8))
  const y = top.y + Math.max(0, (top.h - btnH) / 2)
  const gap = 6
  const closeW = Math.min(72, Math.max(56, top.w * 0.18))
  const restartW = Math.min(64, Math.max(44, top.w * 0.14))
  button(top.x, y, closeW, btnH, copy.common.close, leaveBoard, "#4c4635")
  button(top.x + closeW + gap, y, restartW, btnH, copy.settings.restart, retryRound, "#9c3b32")
  const badgeW = Math.min(156, Math.max(108, top.w * 0.42))
  const badgeX = top.x + top.w - badgeW
  const backgroundX = top.x + closeW + gap + restartW + gap
  drawBackgroundButton(backgroundX, y, Math.min(64, badgeX - gap - backgroundX), btnH)
  const badgeY = top.y + Math.max(0, (top.h - 48) / 2) + 20
  drawRoundBadge(badgeX, badgeY, badgeW, round)

  const pad = 8
  const colW = Math.min(140, (bottom.w - pad * 2 - 12) / 2)
  const leftX = bottom.x + pad
  const rightX = bottom.x + bottom.w - pad - colW
  const statY = bottom.y + 2
  const leftH = drawPointTime(leftX, statY, colW)
  const rightH = drawCoinMoves(rightX, statY, colW)
  const step = game.tutorialStep
  if (step === 1) noteTutorialFocus({ x: badgeX, y: badgeY, w: badgeW, h: 48 }, () => drawRoundBadge(badgeX, badgeY, badgeW, round))
  if (step === 5) noteTutorialFocus({ x: leftX, y: statY, w: colW, h: leftH }, () => drawPointTime(leftX, statY, colW))
  if (step === 6 || step === 7) noteTutorialFocus({ x: rightX, y: statY, w: colW, h: rightH }, () => drawCoinMoves(rightX, statY, colW))
}

function drawSideStats(box: Box) {
  const copy = text()
  const round = getRoundFor(run)
  const btnH = 34
  const gap = 8
  button(box.x, box.y, box.w, btnH, copy.common.close, leaveBoard, "#4c4635")
  button(box.x, box.y + btnH + gap, box.w / 2 - gap / 2, btnH, copy.settings.restart, retryRound, "#9c3b32")
  drawBackgroundButton(box.x + box.w / 2 + gap / 2, box.y + btnH + gap, box.w / 2 - gap / 2, btnH)
  let y = box.y + btnH * 2 + gap + 10
  const badgeW = Math.min(box.w, 140)
  const badgeY = y
  drawRoundBadge(box.x, badgeY, badgeW, round)
  y += 56
  const colW = Math.min(140, box.w)
  const pointY = y
  const pointH = drawPointTime(box.x, pointY, colW)
  const coinY = pointY + pointH + 6
  const coinH = drawCoinMoves(box.x, coinY, colW)
  const step = game.tutorialStep
  if (step === 1) noteTutorialFocus({ x: box.x, y: badgeY, w: badgeW, h: 48 }, () => drawRoundBadge(box.x, badgeY, badgeW, round))
  if (step === 5) noteTutorialFocus({ x: box.x, y: pointY, w: colW, h: pointH }, () => drawPointTime(box.x, pointY, colW))
  if (step === 6 || step === 7) noteTutorialFocus({ x: box.x, y: coinY, w: colW, h: coinH }, () => drawCoinMoves(box.x, coinY, colW))
}

function drawPointTime(x: number, y: number, w: number) {
  const copy = text()
  const round = getRoundFor(run)
  const timeValue = game.time * round.timerPoints
  const shownTime = Math.floor(timeValue)
  let cursor = y
  cursor += drawStat(x, cursor, w, copy.common.points, String(game.points), "bam", "points") + 6
  cursor += drawStat(x, cursor, w, game.pause ? copy.common.paused : copy.common.penalty, String(shownTime), "black", "time", {
    bar: timeValue - shownTime,
    glow: game.pause ? "paused" : undefined,
  })
  return cursor - y
}

function drawCoinMoves(x: number, y: number, w: number) {
  const copy = text()
  const urgency = moveUrgency()
  const moveHue: AccentHue = urgency === "urgent" ? "crack" : urgency === "normal" ? "dot" : "bone"
  let cursor = y
  cursor += drawStat(x, cursor, w, copy.common.coins, String(game.coins), "crack", "coins") + 6
  cursor += drawStat(x, cursor, w, copy.common.moves, String(countMoves()), moveHue, `moves-${moveHue}`, {
    glow: urgency === "normal" ? undefined : urgency,
  })
  return cursor - y
}

function drawRoundBadge(
  x: number,
  y: number,
  w: number,
  round: ReturnType<typeof getRoundFor>,
) {
  const titleH = 22
  const valueH = 26
  const h = titleH + valueH
  const dot = getHueColor("dot")
  ctx.save()
  roundRect(ctx, x, y, w, h, 8)
  ctx.clip()
  ctx.fillStyle = dot("30")
  ctx.fillRect(x, y, w, titleH)
  ctx.fillStyle = dot("90")
  ctx.fillRect(x, y + titleH, w, valueH)
  ctx.fillStyle = dot("90")
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `14px ${FONT}`
  ctx.fillText(roundTitle(run.round), x + w / 2, y + titleH / 2, w - 8)
  ctx.fillStyle = dot("30")
  ctx.font = `bold 18px ${FONT}`
  ctx.fillText(String(round.pointObjective), x + w / 2, y + titleH + valueH / 2, w - 12)
  ctx.restore()
  ctx.strokeStyle = dot("30")
  ctx.lineWidth = 2
  roundRect(ctx, x + 1, y + 1, w - 2, h - 2, 7)
  ctx.stroke()
}

function drawStat(
  x: number,
  y: number,
  w: number,
  label: string,
  value: string,
  hue: AccentHue,
  key: string,
  extra?: { bar?: number; glow?: "paused" | "mild" | "moderate" | "urgent" },
) {
  const labelH = 18
  const pillH = 28
  const h = labelH + 4 + pillH
  const started = statClock(key, value)
  const elapsed = performance.now() - started
  const pop = easeInOut(Math.min(1, elapsed / STAT_ANIM))
  if (extra?.glow === "paused") drawUrgencyGlow(x + w / 2, y + h / 2, "paused")
  if (extra?.glow && extra.glow !== "paused") drawUrgencyGlow(x + w, y + h, extra.glow)
  ctx.save()
  ctx.globalAlpha = 0.8 + 0.2 * pop
  ctx.translate(x + w / 2, y + h / 2 - 5 * (1 - pop))
  ctx.scale(1.1 - 0.1 * pop, 1.1 - 0.1 * pop)
  ctx.translate(-w / 2, -h / 2)
  const shade = getHueColor(hue)
  ctx.save()
  ctx.globalAlpha = 1
  ctx.fillStyle = shade("90")
  roundRect(ctx, 0, 0, w, labelH, 6)
  ctx.fill()
  ctx.restore()
  ctx.fillStyle = shade("30")
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `14px ${FONT}`
  ctx.fillText(label, w / 2, labelH / 2, w - 8)
  drawPill(0, labelH + 4, w, pillH, hue, value, started, extra?.bar)
  ctx.restore()
  return h
}

function drawPill(
  x: number,
  y: number,
  w: number,
  h: number,
  hue: AccentHue,
  value: string,
  started: number,
  bar?: number,
) {
  const shade = getHueColor(hue)
  ctx.save()
  roundRect(ctx, x, y, w, h, 8)
  ctx.clip()
  const gradient = ctx.createLinearGradient(x, y, x, y + h)
  gradient.addColorStop(0, hueAlpha(shade("50"), 0.8))
  gradient.addColorStop(1, hueAlpha(shade("40"), 0.9))
  ctx.fillStyle = gradient
  ctx.fillRect(x, y, w, h)
  if (bar && bar > 0) {
    ctx.fillStyle = "#f3a04e"
    ctx.fillRect(x, y, w * Math.min(1, bar), h)
  }
  ctx.restore()
  ctx.strokeStyle = shade("30")
  ctx.lineWidth = 1
  roundRect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 8)
  ctx.stroke()
  ctx.strokeStyle = hueAlpha(shade("30"), 0.18)
  ctx.lineWidth = 3
  roundRect(ctx, x - 1.5, y - 1.5, w + 3, h + 3, 10)
  ctx.stroke()
  drawFallingValue(value, x + w / 2, y + h / 2, w - 12, started)
}

function drawFallingValue(value: string, x: number, y: number, maxW: number, started: number) {
  ctx.save()
  ctx.fillStyle = "#fffaf3"
  ctx.textAlign = "left"
  ctx.textBaseline = "middle"
  ctx.font = "bold 18px " + FONT
  const width = ctx.measureText(value).width
  const scale = width > maxW ? maxW / width : 1
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  let cursor = -width / 2
  const chars = [...value]
  const now = performance.now()
  chars.forEach((char, index) => {
    const charW = ctx.measureText(char).width
    const local = (now - started - index * 100) / STAT_ANIM
    let offsetY = 0
    let charScale = 1
    let alpha = 1
    if (local >= 0 && local < 1) {
      const eased = bounceEase(local)
      offsetY = -10 * (1 - eased)
      charScale = 1.5 - 0.5 * eased
      alpha = 0.8 + 0.2 * eased
    }
    ctx.save()
    ctx.globalAlpha *= alpha
    ctx.translate(cursor + charW / 2, offsetY)
    ctx.scale(charScale, charScale)
    ctx.fillText(char, -charW / 2, 0)
    ctx.restore()
    cursor += charW
  })
  ctx.restore()
}

function drawUrgencyGlow(
  x: number,
  y: number,
  kind: "paused" | "mild" | "moderate" | "urgent",
) {
  const wave = Math.sin((Math.PI * (performance.now() % 1500)) / 1500)
  const radius = 110 * (0.9 + 0.1 * wave)
  const strength = kind === "urgent" ? 0.3 : kind === "mild" ? 0.1 : 0.2
  const color =
    kind === "urgent"
      ? getHueColor("crack")("60")
      : kind === "paused"
        ? getHueColor("black")("60")
        : getHueColor("bone")("60")
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
  gradient.addColorStop(0, hueAlpha(color, strength * (1 - wave)))
  gradient.addColorStop(1, hueAlpha(color, 0))
  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
}

function countMoves() {
  return getAvailablePairs(tiles, game).length
}

function boardMetrics(): BoardMetrics {
  if (boardCache) return boardCache
  const mapW = mapGetWidth()
  const mapH = mapGetHeight()
  const depth = Math.max(0, mapGetLevels() - 1)
  const zUnit = TILE_RATIO / 10
  const unitsW = (mapW + 1) / 2 + depth * zUnit
  const unitsH = ((mapH + 1) / 2) * TILE_RATIO + depth * zUnit
  const area = frameBox()
  const pack = (maxW: number, maxH: number) => {
    const tileW = Math.max(1, Math.min(maxW / unitsW, maxH / unitsH))
    return { tileW, spanW: unitsW * tileW, spanH: unitsH * tileW }
  }
  const vertical = pack(area.w, Math.max(1, area.h - TOP_CHROME - BOTTOM_CHROME))
  const horizontal = pack(Math.max(1, area.w - SIDE_CHROME), area.h)
  const axis: BoardMetrics["axis"] = vertical.tileW >= horizontal.tileW ? "vertical" : "horizontal"
  const packed = axis === "vertical" ? vertical : horizontal
  const tileW = packed.tileW * 1.15
  const spanW = unitsW * tileW
  const spanH = unitsH * tileW
  const tileH = tileW * TILE_RATIO
  const side = tileH / 10
  const pad = depth * side
  if (axis === "vertical") {
    const middleH = area.h - TOP_CHROME - BOTTOM_CHROME
    const visualLeft = area.x + (area.w - spanW) / 2
    const visualTop = area.y + TOP_CHROME + (middleH - spanH) / 2
    boardCache = {
      tileW,
      tileH,
      side,
      originX: visualLeft + pad,
      originY: visualTop + pad,
      axis,
      top: { x: area.x, y: area.y, w: area.w, h: TOP_CHROME },
      bottom: { x: area.x, y: area.y + area.h - BOTTOM_CHROME, w: area.w, h: BOTTOM_CHROME },
    }
    return boardCache
  }
  const boardW = Math.max(1, area.w - SIDE_CHROME)
  const visualLeft = area.x + (boardW - spanW) / 2
  const visualTop = area.y + (area.h - spanH) / 2
  boardCache = {
    tileW,
    tileH,
    side,
    originX: visualLeft + pad,
    originY: visualTop + pad,
    axis,
    sideBar: { x: area.x + area.w - SIDE_CHROME, y: area.y, w: SIDE_CHROME, h: area.h },
  }
  return boardCache
}

const effectStarts = new Map<string, number>()
const windSpawned = new Set<string>()
const specks: {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
  size: number
  alpha: number
}[] = []
let shakeX = 0
let shakeY = 0
let shakeUntil = 0
let comboShake = 0
let speckClock = 0

function effectAge(id: string) {
  const now = performance.now()
  let start = effectStarts.get(id)
  if (start === undefined) {
    start = now
    effectStarts.set(id, start)
  }
  return now - start
}

function updateShake() {
  const now = performance.now()
  if (now < shakeUntil) {
    const mag = Math.min(7, comboShake)
    shakeX = Math.sin(now / 30) * mag
    shakeY = Math.cos(now / 25) * mag
  } else {
    shakeX = 0
    shakeY = 0
  }
}

const CLEAR_VOICES = [
  "great",
  "nice",
  "super",
  "awesome",
  "amazing",
  "unreal",
  "fantastic",
  "legendary",
] as const
let clearClock = 0
let clearStreak = 0

function chooseTile(tileId: string) {
  const removed = tiles.filterBy({ deleted: true }).length
  const dragon = game.dragonRun?.combo
  const phoenix = game.phoenixRun?.combo
  selectTile({ tileDb: tiles, game, tileId })
  if (tiles.filterBy({ deleted: true }).length > removed) playClearCombo()
  playRunCombo(dragon, game.dragonRun?.combo, "dragon", "grunt", "end_dragon")
  playRunCombo(phoenix, game.phoenixRun?.combo, "phoenix", "screech", "end_phoenix")
}

function playClearCombo() {
  const now = Date.now()
  if (!clearClock || now - clearClock > 3000) clearStreak = 0
  else {
    clearStreak += 1
    const voice = CLEAR_VOICES[clearStreak - 3]
    if (voice) play(voice)
  }
  clearClock = now
}

function playRunCombo(
  prev: number | undefined,
  combo: number | undefined,
  start: string,
  hit: string,
  end: string,
) {
  if (combo) play("thunder")
  if (prev === undefined && combo !== undefined) play(start)
  else if (prev && combo === undefined) play(end)
  else if (combo && prev && combo > prev) {
    comboShake = combo
    shakeUntil = performance.now() + 200
    play(hit)
  }
}

function watchBoardEffects() {
  createEffect((prevPairs: number) => {
    const pairs = getAvailablePairs(tiles, game).length
    const alive = tiles.filterBy({ deleted: false }).length
    if (alive > 6) {
      if (prevPairs > 1 && pairs === 1) play("alarm3")
      else if (prevPairs > 2 && pairs === 2) play("alarm2")
      else if (prevPairs > 3 && pairs === 3) play("alarm1")
    }
    return pairs
  }, getAvailablePairs(tiles, game).length)
}

function place(tile: Tile, metrics: ReturnType<typeof boardMetrics>): Placed {
  return {
    x: metrics.originX + (tile.x * metrics.tileW) / 2 - tile.z * metrics.side + shakeX,
    y: metrics.originY + (tile.y * metrics.tileH) / 2 - tile.z * metrics.side + shakeY,
    w: metrics.tileW,
    h: metrics.tileH,
    z: tile.z * 100 + tile.x * 2 + tile.y * 3,
  }
}

function deletionPose(age: number) {
  const t = Math.min(1, age / DELETED_DURATION)
  if (t < 0.2) {
    const u = t / 0.2
    return { scaleX: 1 + 0.05 * u, scaleY: 1 - 0.1 * u, alpha: 1 - 0.1 * u, lift: 0 }
  }
  if (t < 0.5) {
    const u = (t - 0.2) / 0.3
    return {
      scaleX: 1.05 - 0.15 * u,
      scaleY: 0.9 + 0.15 * u,
      alpha: 0.9 - 0.4 * u,
      lift: 0,
    }
  }
  const u = (t - 0.5) / 0.5
  return {
    scaleX: 0.9 - 0.6 * u,
    scaleY: 1.05 - 0.05 * u,
    alpha: 0.5 * (1 - u),
    lift: 10 * u,
  }
}

function spawnWind(direction: string) {
  for (let i = 0; i < 48; i++) {
    const z = Math.random()
    let vx = (Math.random() - 0.5) * 40
    let vy = 40 + Math.random() * 70
    if (direction === "n") vy = -(90 + Math.random() * 110)
    if (direction === "s") vy = 90 + Math.random() * 110
    if (direction === "e") {
      vx = 90 + Math.random() * 110
      vy = (Math.random() - 0.5) * 40
    }
    if (direction === "w") {
      vx = -(90 + Math.random() * 110)
      vy = (Math.random() - 0.5) * 40
    }
    specks.push({
      x: Math.random() * viewW,
      y: Math.random() * viewH,
      vx,
      vy,
      life: 0,
      max: 1000 + (1 - z) * 1000,
      size: 4 + z * 8,
      alpha: 0.25 + z * 0.55,
    })
  }
  if (specks.length > 80) specks.splice(0, specks.length - 80)
}

function drawSpecks() {
  const now = performance.now()
  const dt = speckClock ? Math.min(0.05, (now - speckClock) / 1000) : 0.016
  speckClock = now
  ctx.save()
  for (let i = specks.length - 1; i >= 0; i--) {
    const speck = specks[i]!
    speck.life += dt * 1000
    speck.x += speck.vx * dt
    speck.y += speck.vy * dt
    if (speck.life >= speck.max) {
      specks.splice(i, 1)
      continue
    }
    ctx.globalAlpha = speck.alpha * (1 - speck.life / speck.max)
    ctx.fillStyle = "#f7f1e4"
    ctx.beginPath()
    ctx.arc(speck.x, speck.y, speck.size / 2, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function paintFrame(
  file: string,
  frame: number,
  frames: number,
  dx: number,
  dy: number,
  size: number,
) {
  const image = images.get(file)
  if (!image || image.width <= 0 || image.height <= 0 || size <= 0) return
  const index = Math.max(0, Math.min(frames - 1, frame))
  const sw = image.width / frames
  ctx.drawImage(
    image as unknown as CanvasImageSource,
    index * sw,
    0,
    sw,
    image.height,
    dx,
    dy,
    size,
    size,
  )
}

function pruneEffects() {
  for (const id of effectStarts.keys()) {
    const name = animations[id]?.name
    if (name !== "deleted" && name !== "shake") effectStarts.delete(id)
  }
}

function drawPop(tile: Tile, box: Placed, board: { tileDb: TileDb; game: Game } = { tileDb: tiles, game }) {
  const age = effectAge(tile.id)
  if (age > FLOATING_NUMBER_DURATION) return
  if (isWind(tile.cardId) && !windSpawned.has(tile.id)) {
    windSpawned.add(tile.id)
    spawnWind(String(getCard(tile.cardId).rank))
  }
  const pose = deletionPose(age)
  ctx.save()
  ctx.translate(box.x + box.w / 2, box.y + box.h / 2 - pose.lift)
  ctx.scale(pose.scaleX, pose.scaleY)
  ctx.translate(-(box.x + box.w / 2), -(box.y + box.h / 2))
  const material = getMaterial({ tile, tileDb: board.tileDb, game: board.game })
  drawTile(tile, box, { free: true, material, shadowed: false, fade: pose.alpha, tileDb: board.tileDb })
  ctx.restore()

  if (age < FLOATING_NUMBER_DURATION / 2) {
    const frames = 64
    const frame = Math.min(frames - 1, Math.floor((age / (FLOATING_NUMBER_DURATION / 2)) * frames))
    ctx.save()
    ctx.globalAlpha = age < 200 ? 0.28 + (age / 200) * 0.45 : 0.72
    paintFrame("sprites/smoke.webp", frame, frames, box.x - box.w / 2, box.y, box.w * 2)
    ctx.restore()
  }

  const rise = (age / FLOATING_NUMBER_DURATION) * box.h * 1.6
  const fade = 1 - age / FLOATING_NUMBER_DURATION
  const cx = box.x + box.w / 2
  let scoreY = box.y + box.h / 2 - rise
  ctx.save()
  ctx.globalAlpha = fade
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `bold ${Math.max(14, box.h * 0.28)}px ${FONT}`
  if (tile.points) {
    drawScorePill(`+${tile.points}`, cx, scoreY, "#3b9a36")
    scoreY -= box.h * 0.42
  }
  if (tile.coins) drawScorePill(`+${tile.coins}`, cx, scoreY, "#d94b44")
  ctx.restore()
}

function drawScorePill(label: string, x: number, y: number, fill: string) {
  const width = ctx.measureText(label).width + 16
  const height = 22
  ctx.fillStyle = fill
  roundRect(ctx, x - width / 2, y - height / 2, width, height, 11)
  ctx.fill()
  ctx.fillStyle = "#fffaf3"
  ctx.fillText(label, x, y)
}

function drawComboBanner() {
  const dragon = game.dragonRun
  const phoenix = game.phoenixRun
  if (!dragon && !phoenix) return
  const top = Math.max(12, safeTop) + 50
  if (dragon) {
    const hue = hueFromColor(dragon.color)
    drawRunWash(getHueColor(hue)("60"), Math.min(0.9, 0.2 + dragon.combo * 0.1))
    drawMuzzles(top, hue)
    drawRunLabel(text().common.dragonRun, dragon.combo, getHueColor(hue)("40"), top)
  }
  if (phoenix) {
    if (!dragon) drawRunWash(getHueColor("bone")("60"), Math.min(0.9, 0.2 + phoenix.combo * 0.1))
    const y = dragon ? top + 46 : top
    if (phoenix.number) {
      ctx.save()
      ctx.globalAlpha = 0.45
      ctx.fillStyle = getHueColor("bone")("40")
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.font = `64px ${FONT}`
      ctx.fillText(String(phoenix.number), viewW / 2, y - 36)
      ctx.restore()
    }
    drawRunLabel(text().common.phoenixRun, phoenix.combo, getHueColor("bone")("40"), y)
  }
}

function drawRunWash(color: string, alpha: number) {
  const gradient = ctx.createLinearGradient(0, 0, 0, viewH * 0.5)
  gradient.addColorStop(0, withAlpha(color, alpha))
  gradient.addColorStop(1, withAlpha(color, 0))
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, viewW, viewH * 0.5)
}

function drawMuzzles(y: number, hue: ReturnType<typeof hueFromColor>) {
  const size = Math.min(120, viewW * 0.24)
  const frame = Math.floor(performance.now() / 50) % 16
  ctx.save()
  if (hue === "black") ctx.globalAlpha = 0.35
  paintFrame("sprites/muzzle.webp", frame, 16, viewW * 0.08, y - size * 0.35, size)
  ctx.translate(viewW * 0.92, y - size * 0.35)
  ctx.scale(-1, 1)
  paintFrame("sprites/muzzle.webp", frame, 16, 0, 0, size)
  ctx.restore()
}

function drawRunLabel(label: string, combo: number, color: string, y: number) {
  const pulse = 0.98 + Math.sin(performance.now() / 160) * 0.02
  const textLabel = `${label} x${combo}`
  ctx.save()
  ctx.translate(viewW / 2, y)
  ctx.scale(pulse, pulse)
  ctx.font = `bold 22px ${FONT}`
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  const width = ctx.measureText(textLabel).width + 28
  ctx.fillStyle = withAlpha(color, 0.85)
  roundRect(ctx, -width / 2, -16, width, 32, 12)
  ctx.fill()
  ctx.fillStyle = "#fffaf3"
  ctx.fillText(textLabel, 0, 0)
  ctx.restore()
}

function withAlpha(hex: string, alpha: number) {
  const value = Math.round(Math.min(1, Math.max(0, alpha)) * 255)
    .toString(16)
    .padStart(2, "0")
  return hex.length === 7 ? `${hex}${value}` : hex
}

function drawBoard() {
  pruneEffects()
  setShadowMemo(true)
  try {
    drawBoardTiles()
  } finally {
    setShadowMemo(false)
  }
}

function drawBoardTiles() {
  const metrics = boardMetrics()
  const shadows = getActiveShadows(tiles)
  const alive = tiles
    .filterBy({ deleted: false })
    .map((tile) => ({ tile, box: place(tile, metrics), fading: false }))
  const fading = tiles
    .filterBy({ deleted: true })
    .filter((tile) => animations[tile.id]?.name === "deleted")
    .map((tile) => ({ tile, box: place(tile, metrics), fading: true }))
  const shown = [...alive, ...fading].sort((a, b) => a.box.z - b.box.z)

  for (const item of shown) {
    if (item.fading) {
      drawPop(item.tile, item.box)
      continue
    }
    const shake = animations[item.tile.id]?.name === "shake"
    const box = shake
      ? { ...item.box, x: item.box.x + Math.sin(effectAge(item.tile.id) / 25) * 5 }
      : item.box
    const free = isFree(tiles, item.tile, game)
    const material = getMaterial({ tile: item.tile, tileDb: tiles, game })
    const suit = getCard(item.tile.cardId).suit
    drawTile(item.tile, box, {
      free,
      material,
      shadowed: shadows.has(suit),
    })
    if (free && !game.endCondition && !boardTutorialLines().length) {
      const depth = box.h / 10
      hits.push({
        x: box.x,
        y: box.y,
        w: box.w + depth,
        h: box.h + depth,
        onTap: () => {
          if (!isFree(tiles, item.tile, game)) return
          play("click")
          chooseTile(item.tile.id)
        },
      })
    }
  }
  drawSpecks()
}

function faceFile(tile: Tile, free: boolean, tileDb: TileDb = tiles) {
  if (isElement(tile.cardId)) return `tiles/${tile.cardId}${free ? 1 : 2}.webp`
  if (isTaijitu(tile.cardId)) {
    return `tiles/${tile.cardId}${isTaijituActive(tile, tileDb) ? 2 : 1}.webp`
  }
  return `tiles/${tile.cardId}.webp`
}

function traceTileSide(x: number, y: number, w: number, h: number, radius: number, depth: number) {
  ctx.beginPath()
  ctx.moveTo(x, y + radius)
  ctx.lineTo(x, y + h - radius)
  ctx.quadraticCurveTo(x, y + h, x + depth, y + h + depth)
  ctx.lineTo(x + w - radius + depth, y + h + depth)
  ctx.arc(x + w - radius + depth, y + h - radius + depth, radius, Math.PI / 2, 0, true)
  ctx.lineTo(x + w + depth, y + depth + radius)
  ctx.quadraticCurveTo(x + w + depth, y + depth, x + w, y)
  ctx.lineTo(x + radius, y)
  ctx.arc(x + radius, y + radius, radius, -Math.PI / 2, Math.PI, true)
  ctx.closePath()
}

function traceBottomSide(x: number, y: number, w: number, h: number, radius: number, depth: number) {
  ctx.beginPath()
  ctx.moveTo(x, y + h - radius)
  ctx.quadraticCurveTo(x, y + h, x + depth, y + h + depth)
  ctx.lineTo(x + w - radius + depth, y + h + depth)
  ctx.arc(x + w - radius + depth, y + h - radius + depth, radius, Math.PI / 2, 0, true)
  ctx.lineTo(x + w, y + h - radius)
  ctx.arc(x + w - radius, y + h - radius, radius, 0, Math.PI / 2)
  ctx.lineTo(x + radius, y + h)
  ctx.arc(x + radius, y + h - radius, radius, Math.PI / 2, Math.PI)
  ctx.closePath()
}

const tileBlocks = new Map<
  string,
  { canvas: WechatMinigame.Canvas; depth: number; radius: number }
>()
let tileBlockFailed = false

function paintTileBlock(
  w: number,
  h: number,
  material: ReturnType<typeof getMaterial>,
) {
  const dw = Math.max(1, Math.round(w))
  const dh = Math.max(1, Math.round(h))
  const depth = dh / 10
  const radius = Math.max(2, Math.min(dw / 10, dh / 2))
  const key = `${material}:${dw}x${dh}@${dpr}`
  const cached = tileBlocks.get(key)
  if (cached) return cached
  if (tileBlockFailed) return null
  if (tileBlocks.size > 24) tileBlocks.clear()
  const pad = 2
  const sheet = wx.createCanvas()
  if (sheet === canvas) {
    tileBlockFailed = true
    return null
  }
  sheet.width = Math.max(1, Math.ceil((dw + depth + pad) * dpr))
  sheet.height = Math.max(1, Math.ceil((dh + depth + pad) * dpr))
  const saved = ctx
  try {
    ctx = sheet.getContext("2d")
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    drawTileBlock(0, 0, dw, dh, material, 1)
  } finally {
    ctx = saved
  }
  const block = { canvas: sheet, depth, radius }
  tileBlocks.set(key, block)
  return block
}

function drawTileBlock(
  x: number,
  y: number,
  w: number,
  h: number,
  material: ReturnType<typeof getMaterial>,
  fade = 1,
) {
  const depth = h / 10
  const radius = Math.max(2, Math.min(w / 10, h / 2))
  const hue = hueFromMaterial(material)
  const shade = getHueColor(hue)
  const shiny = isShiny(material)
  ctx.save()
  const side = ctx.createLinearGradient(x, y, x + w + depth, y + h + depth)
  side.addColorStop(0, shade(shiny ? "10" : "50"))
  side.addColorStop(0.5, shade(shiny ? "10" : "50"))
  side.addColorStop(0.52, shade(shiny ? "20" : "60"))
  side.addColorStop(1, shade(shiny ? "30" : "70"))
  ctx.globalAlpha = Math.min(1, opacity(material) * 1.7) * fade
  ctx.fillStyle = side
  traceTileSide(x, y, w, h, radius, depth)
  ctx.fill()
  const bottom = ctx.createLinearGradient(x, y + h, x, y + h + depth)
  bottom.addColorStop(0, shade(shiny ? "20" : "50"))
  bottom.addColorStop(1, shade(shiny ? "10" : "30"))
  ctx.fillStyle = bottom
  traceBottomSide(x, y, w, h, radius, depth)
  ctx.fill()
  const face = ctx.createLinearGradient(x, y + h, x + w, y)
  face.addColorStop(0, shade(shiny ? "20" : "80"))
  face.addColorStop(0.5, shade(shiny ? "30" : "90"))
  face.addColorStop(1, shade(shiny ? "30" : "90"))
  ctx.globalAlpha = opacity(material) * fade
  ctx.fillStyle = face
  roundRect(ctx, x, y, w, h, radius)
  ctx.fill()
  ctx.globalAlpha = fade
  ctx.strokeStyle = shade(shiny ? "60" : material === "bone" ? "90" : "80")
  ctx.lineWidth = 1
  roundRect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, radius)
  ctx.stroke()
  ctx.restore()
  return { depth, radius }
}

function drawTile(
  tile: Tile,
  box: Placed,
  options: {
    free: boolean
    material: ReturnType<typeof getMaterial>
    shadowed: boolean
    fade?: number
    tileDb?: TileDb
  },
) {
  const fade = options.fade ?? 1
  const locked = !options.free && !tile.selected && !tile.deleted
  const block = paintTileBlock(box.w, box.h, options.material)
  let radius: number
  if (!block) {
    radius = drawTileBlock(box.x, box.y, box.w, box.h, options.material, fade).radius
  } else {
    radius = block.radius
    ctx.save()
    ctx.globalAlpha *= fade
    ctx.drawImage(
      block.canvas as unknown as CanvasImageSource,
      box.x,
      box.y,
      Math.round(box.w) + block.depth + 2,
      Math.round(box.h) + block.depth + 2,
    )
    ctx.restore()
  }
  const image = images.get(faceFile(tile, options.free, options.tileDb))
  if (image?.width && !options.shadowed) {
    const padX = Math.max(1, box.w * 0.05)
    const padY = padX * TILE_RATIO
    ctx.save()
    ctx.globalAlpha = fade
    roundRect(ctx, box.x, box.y, box.w, box.h, radius)
    ctx.clip()
    paintImage(image, box.x + padX, box.y + padY, box.w - padX * 2, box.h - padY * 2)
    ctx.restore()
  }
  if (options.shadowed || locked) {
    ctx.save()
    ctx.globalAlpha = fade
    ctx.fillStyle = options.shadowed ? "#111" : "rgba(80,80,80,0.38)"
    traceTileSide(box.x, box.y, box.w, box.h, radius, box.h / 10)
    ctx.fill()
    ctx.restore()
  }
  if (tile.selected) {
    ctx.fillStyle = "rgba(153,102,51,0.45)"
    roundRect(ctx, box.x, box.y, box.w, box.h, radius)
    ctx.fill()
    ctx.strokeStyle = "#996633"
    ctx.lineWidth = 3
    roundRect(ctx, box.x + 1.5, box.y + 1.5, box.w - 3, box.h - 3, radius)
    ctx.stroke()
  }
}

const WIN_TITLES = ["victory", "success", "champion", "awesome", "winner", "glorious", "wellPlayed"] as const
const DEFEAT_TITLES = ["defeat", "gameOver", "oops", "failed", "crushed", "wasted"] as const
type SettlementFall = {
  cardId: string
  startX: number
  endX: number
  rotation: number
  duration: number
  delay: number
}
let settlementId = ""
let settlementAt = 0
let settlementTitle = ""
let settlementFalls: SettlementFall[] = []

function drawGameOver() {
  const copy = text()
  const round = getRoundFor(run)
  const penalty = getPenalty(game.time, round)
  const total = game.points - penalty
  const win = game.endCondition === "empty-board" && total >= round.pointObjective
  const id = `${run.runId}-${run.round}-${game.endCondition}-${run.retries}`
  if (settlementId !== id) {
    settlementId = id
    settlementAt = performance.now()
    const titles = win ? WIN_TITLES : DEFEAT_TITLES
    const picked = titles[Math.floor(Math.random() * titles.length)]!
    settlementTitle = win ? copy.gameOver.win[picked] : copy.gameOver.defeat[picked]
    settlementFalls = makeSettlementFalls()
    play(win ? "won" : "lost")
  }

  const achievement = total / round.pointObjective
  const over = achievement > 1 ? Math.min(Math.floor((achievement - 1) * 2), 12) : 0
  const cards: { hue: AccentHue; rows: { label: string; value: string }[] }[] = []
  if (win) {
    const rows = [{ label: copy.gameOver.roundReward, value: `+ $${calculateIncome(run)}` }]
    if (game.coins) rows.push({ label: copy.gameOver.tileCoins, value: `+ $${game.coins}` })
    if (over) {
      rows.push({
        label: fill(copy.gameOver.overachiever, { percent: Math.round(achievement * 100) }),
        value: `+ $${over}`,
      })
    }
    cards.push({ hue: "crack", rows })
  }
  cards.push({ hue: "bam", rows: [{ label: copy.common.points, value: `+${game.points}` }] })
  if (round.timerPoints) {
    cards.push({
      hue: "black",
      rows: [{ label: fill(copy.gameOver.timePenalty, { time: game.time }), value: `-${penalty}` }],
    })
  }
  cards.push({
    hue: "dot",
    rows: [
      { label: copy.gameOver.totalPoints, value: String(total) },
      { label: copy.common.objective, value: String(round.pointObjective) },
    ],
  })

  const fade = bounceEase(Math.min(1, (performance.now() - settlementAt) / 1000))
  ctx.save()
  ctx.globalAlpha = Math.max(0.001, fade)
  drawSettlementWash(win)
  drawSettlementFalls()
  hits.push({ x: 0, y: 0, w: viewW, h: viewH, onTap: () => {} })

  const area = frameBox()
  const columnW = Math.min(420, area.w)
  const columnX = area.x + (area.w - columnW) / 2
  const title = `${roundTitle(run.round)}: ${settlementTitle}`
  const subtitle = win
    ? ""
    : game.endCondition === "no-pairs"
      ? copy.gameOver.noPairs
      : copy.gameOver.notEnoughPoints
  const cardHeights = cards.map((card) => detailCardHeight(card.rows.length))
  const contentH =
    40 +
    (subtitle ? 36 : 0) +
    20 +
    cardHeights.reduce((sum, height) => sum + height, 0) +
    Math.max(0, cards.length - 1) * 8 +
    24 +
    48
  let y = area.y + Math.max(0, (area.h - contentH) / 2)

  drawRevealText(title, columnX, y, columnW, 28, win ? "bam" : "crack", "40", settlementAt + 100, 400, -30)
  y += 40
  if (subtitle) {
    drawRevealText(subtitle, columnX, y, columnW, 20, "crack", "30", settlementAt + 400, 400, -30)
    y += 36
  }
  y += 20
  cards.forEach((card, index) => {
    const height = drawDetailCard(columnX, y, columnW, card.hue, card.rows, settlementAt + 400 + index * 200)
    y += height + 8
  })
  y += 16
  const action = win
    ? nextStage() === "reward"
      ? copy.common.reward
      : nextStage() === "end"
        ? copy.common.celebrate
        : copy.common.goToShop
    : copy.gameOver.trySameRun
  drawRevealButton(columnX, y, columnW, action, win ? "bam" : "crack", settlementAt + 1000, () => {
    if (win) goNext()
    else retryRound()
  })
  ctx.restore()
}

function makeSettlementFalls(): SettlementFall[] {
  const rng = new Rand(`${run.runId}-${run.round}-fall`)
  const ids = getRunLevels(run.runId)
    .filter((level) => level.level <= unlockedLevel(run.round))
    .flatMap((level) => level.tileItems.map((item) => item.cardId))
  return shuffle(ids, rng)
    .slice(0, 10)
    .map((cardId) => {
      const startX = rng.next() * viewW
      return {
        cardId,
        startX,
        endX: startX + (rng.next() - 0.5) * 400,
        rotation: (rng.next() - 0.5) * 720,
        duration: 7 + rng.next() * 12,
        delay: rng.next() * 10,
      }
    })
}

function drawSettlementWash(win: boolean) {
  const hue = getHueColor(win ? "bam" : "crack")
  const top = hue(win ? "80" : "60")
  const bottom = hue("90")
  const linear = ctx.createLinearGradient(0, 0, 0, viewH)
  linear.addColorStop(0, hueAlpha(top, win ? 0.7 : 0.7))
  linear.addColorStop(1, hueAlpha(bottom, 0.95))
  ctx.fillStyle = linear
  ctx.fillRect(0, 0, viewW, viewH)
  const radius = Math.max(viewW, viewH) * 0.55
  const radial = ctx.createRadialGradient(viewW / 2, viewH / 2, 0, viewW / 2, viewH / 2, radius)
  radial.addColorStop(0, hueAlpha(top, 1))
  radial.addColorStop(0.9, hueAlpha(bottom, 0))
  radial.addColorStop(1, hueAlpha(bottom, 0))
  ctx.fillStyle = radial
  ctx.fillRect(0, 0, viewW, viewH)
}

function drawSettlementFalls() {
  const now = performance.now() / 1000
  const width = Math.min(56, viewW * 0.14)
  for (const fall of settlementFalls) {
    const elapsed = (now + fall.delay) % fall.duration
    const t = elapsed / fall.duration
    const x = fall.startX + (fall.endX - fall.startX) * t
    const y = viewH * 1.1 * t
    ctx.save()
    ctx.globalAlpha *= t < 0.5 ? (t / 0.5) * 0.7 : 0.7
    ctx.translate(x + width / 2, y + (width * TILE_RATIO) / 2)
    ctx.rotate((fall.rotation * t * Math.PI) / 180)
    drawLooseTile(fall.cardId, -width / 2, -(width * TILE_RATIO) / 2, width)
    ctx.restore()
  }
}

function revealMotion(start: number, duration: number, distance: number) {
  const t = (performance.now() - start) / duration
  if (t <= 0) return { y: distance, scale: 0.8, alpha: 0 }
  const eased = bounceEase(Math.min(1, t))
  return { y: distance * (1 - eased), scale: 0.8 + 0.2 * eased, alpha: eased }
}

function drawRevealText(
  label: string,
  x: number,
  y: number,
  w: number,
  size: number,
  hue: AccentHue,
  shade: "30" | "40",
  start: number,
  duration: number,
  distance: number,
) {
  const motion = revealMotion(start, duration, distance)
  ctx.save()
  ctx.globalAlpha *= motion.alpha
  ctx.translate(x + w / 2, y + size / 2 + motion.y)
  ctx.scale(motion.scale, motion.scale)
  ctx.fillStyle = getHueColor(hue)(shade)
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `${size}px ${FONT}`
  ctx.fillText(label, 0, 0, w)
  ctx.restore()
}

function detailCardHeight(rows: number) {
  return 24 + rows * 26 + Math.max(0, rows - 1) * 8
}

function drawDetailCard(
  x: number,
  y: number,
  w: number,
  hue: AccentHue,
  rows: { label: string; value: string }[],
  start: number,
) {
  const h = detailCardHeight(rows.length)
  const motion = revealMotion(start, 400, -30)
  const shade = getHueColor(hue)
  ctx.save()
  ctx.globalAlpha *= motion.alpha
  ctx.translate(x + w / 2, y + h / 2 + motion.y)
  ctx.scale(motion.scale, motion.scale)
  ctx.translate(-(w / 2), -(h / 2))
  const gradient = ctx.createLinearGradient(0, 0, w, 0)
  gradient.addColorStop(0, hueAlpha(shade("50"), 0.4))
  gradient.addColorStop(1, hueAlpha(shade("50"), 0.2))
  ctx.fillStyle = gradient
  roundRect(ctx, 0, 0, w, h, 8)
  ctx.fill()
  ctx.strokeStyle = hueAlpha(shade("40"), 0.2)
  ctx.lineWidth = 1
  ctx.stroke()
  ctx.font = `16px ${FONT}`
  ctx.textBaseline = "middle"
  const valueX = Math.min(w * 0.72, Math.max(...rows.map((row) => ctx.measureText(row.label).width)) + 44)
  rows.forEach((row, index) => {
    const rowY = 12 + index * 34 + 13
    ctx.textAlign = "left"
    ctx.fillStyle = shade("40")
    ctx.fillText(row.label, 12, rowY, Math.max(20, valueX - 20))
    ctx.fillStyle = shade("30")
    ctx.fillText(row.value, valueX, rowY, Math.max(20, w - valueX - 12))
  })
  ctx.restore()
  return h
}

function drawRevealButton(
  x: number,
  y: number,
  columnW: number,
  label: string,
  hue: AccentHue,
  start: number,
  onTap: () => void,
) {
  ctx.font = `18px ${FONT}`
  const w = Math.min(columnW, Math.max(168, ctx.measureText(label).width + 48))
  const h = 48
  const motion = revealMotion(start, 200, 24)
  const left = x + (columnW - w) / 2
  const shade = getHueColor(hue)
  ctx.save()
  ctx.globalAlpha *= motion.alpha
  ctx.translate(left + w / 2, y + h / 2 + motion.y)
  ctx.scale(motion.scale, motion.scale)
  ctx.translate(-(w / 2), -(h / 2))
  const gradient = ctx.createLinearGradient(0, 0, 0, h)
  gradient.addColorStop(0, hueAlpha(shade("50"), 0.7))
  gradient.addColorStop(1, hueAlpha(shade("40"), 0.9))
  ctx.fillStyle = gradient
  roundRect(ctx, 0, 0, w, h, 16)
  ctx.fill()
  ctx.strokeStyle = shade("30")
  ctx.lineWidth = 1
  ctx.stroke()
  ctx.fillStyle = shade("90")
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `18px ${FONT}`
  ctx.fillText(label, w / 2, h / 2, w - 20)
  ctx.restore()
  if (motion.alpha > 0.4) {
    hits.push({ x: left, y: y + motion.y, w, h, onTap })
  }
}

function nextStage() {
  return stageAfterWin(run)
}

function goNext() {
  const round = getRoundFor(run)
  const penalty = getPenalty(game.time, round)
  const total = game.points - penalty
  const achievement = total / round.pointObjective
  const over = achievement > 1 ? Math.min(Math.floor((achievement - 1) * 2), 12) : 0
  batch(() => {
    run.money += calculateIncome(run) + game.coins + over
    run.totalPoints += total
    run.stage = nextStage()
  })
  if (rankName) rankEntries = publishScore(rankName, standing().round, standing().points).entries
  play("click")
}

function retryRound() {
  batch(() => {
    run.retries += 1
    const key = roundPersistentKey(run)
    setMutable(game, initialGameState(run.runId))
    initializeTileState(key, deck.all, tiles)
  })
  play("click")
}

function currentRewards() {
  const key = `${run.runId}-${run.round}`
  if (rewardKey === key) return rewardItems
  const level = levelForReward(run.runId, run.round)
  rewardKey = key
  if (!level) {
    rewardCatalog = []
    rewardItems = []
    return rewardItems
  }
  const rng = new Rand(key)
  rewardCatalog = shuffle(uniqueBy(level.tileItems, (item) => item.cardId), rng)
  rewardItems = rewardCatalog.slice(0, level.rewards)
  return rewardItems
}

function rewardLabel(cardId: string) {
  const copy = text()
  const card = getCard(cardId as Tile["cardId"])
  const suitName = copy.suit[card.suit]
  if (card.suit === "dragon" || card.suit === "rabbit" || card.suit === "element" || card.suit === "shadow") {
    const color = copy.color[card.rank as "r" | "g" | "b" | "k"]
    return fill(copy.cardName[card.suit], { color })
  }
  if (card.suit === "wind") {
    const direction = copy.windDirections[card.rank as "n" | "s" | "e" | "w"]
    return fill(copy.cardName.wind, { direction })
  }
  if (card.suit === "mutation" || card.suit === "gem") {
    const named = copy.cardName[card.id as keyof typeof copy.cardName]
    if (typeof named === "string") return named
  }
  return card.rank ? `${suitName} ${card.rank}` : suitName
}

function ensureSandbox(suit: string) {
  const key = `${run.runId}-${run.round}`
  if (sandboxKey === key) return
  sandboxKey = key
  sandboxStarted = performance.now()
  sandboxSuit = suit
  play("reward")
  const spec = SANDBOXES[suit]
  if (!spec) {
    sandboxDb = null
    sandboxGame = null
    sandboxTarget = 0
    return
  }
  sandboxTarget = spec.points
  sandboxGame = createMutable(initialGameState("sandbox"))
  sandboxDb = initTileDb(sandboxRecord(spec.tiles))
}

function sandboxTile(tile: SandboxTile): Tile {
  return {
    id: "",
    cardId: tile.cardId,
    x: tile.x,
    y: tile.y,
    z: tile.z,
    deleted: false,
    selected: false,
    material: tile.material ?? "bone",
    points: 0,
    coins: 0,
  }
}

function sandboxRecord(tilesToMake: SandboxTile[]) {
  const made: Record<string, Tile> = {}
  for (const tile of tilesToMake) {
    const id = nanoid()
    made[id] = { ...sandboxTile(tile), id }
  }
  return made
}

function resetSandbox() {
  const spec = SANDBOXES[sandboxSuit]
  if (!spec || !sandboxDb || !sandboxGame) return
  sandboxDb.update(sandboxRecord(spec.tiles))
  setMutable(sandboxGame, initialGameState("sandbox"))
}

function playSandboxTile(tileId: string) {
  if (!sandboxDb || !sandboxGame || sandboxGame.endCondition) return
  const removed = sandboxDb.filterBy({ deleted: true }).length
  const dragon = sandboxGame.dragonRun?.combo
  const phoenix = sandboxGame.phoenixRun?.combo
  play("click")
  selectTile({ tileDb: sandboxDb, game: sandboxGame, tileId })
  if (sandboxDb.filterBy({ deleted: true }).length > removed) playClearCombo()
  playRunCombo(dragon, sandboxGame.dragonRun?.combo, "dragon", "grunt", "end_dragon")
  playRunCombo(phoenix, sandboxGame.phoenixRun?.combo, "phoenix", "screech", "end_phoenix")
}

function drawReward() {
  const copy = text()
  const picked = currentRewards()
  const level = levelForReward(run.runId, run.round)
  const suit = picked[0] ? getCard(picked[0].cardId).suit : "wind"
  ensureSandbox(suit)
  drawRewardPaper()
  const area = frameBox()
  const motion = revealMotion(sandboxStarted, 400, -30)
  ctx.save()
  ctx.globalAlpha *= Math.max(0.001, motion.alpha)
  ctx.translate(0, motion.y)
  const columnW = Math.min(520, area.w)
  const x = area.x + (area.w - columnW) / 2
  let y = area.y + 4
  const title = level?.rewards === 1 ? `${copy.runReward.title} ${copy.runReward.subtitle}` : copy.runReward.title
  ctx.fillStyle = getHueColor("dot")("40")
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `26px ${FONT}`
  ctx.fillText(title, x + columnW / 2, y + 16, columnW)
  y += 36
  ctx.fillStyle = getHueColor("dot")("50")
  ctx.font = `22px ${FONT}`
  const heading = level?.rewards === 1 && picked[0] ? rewardLabel(picked[0].cardId) : copy.suit[suit as keyof typeof copy.suit]
  ctx.fillText(heading, x + columnW / 2, y + 14, columnW)
  y += 36
  y += drawRewardTiles(x, y, columnW, rewardCatalog, new Set(picked.map((item) => item.cardId))) + 12
  const explanation =
    suit in copy.tileDetails.explanation
      ? plain(copy.tileDetails.explanation[suit as keyof typeof copy.tileDetails.explanation])
      : ""
  ctx.fillStyle = getHueColor("dot")("30")
  wrapText(explanation, x, y, columnW, 22, "16px", getHueColor("dot")("30"))
  const lines = Math.max(1, explanation.split("\n").length + Math.floor(explanation.length / 28))
  y += lines * 22 + 12
  const sandboxBottom = area.y + area.h - 68
  if (sandboxDb && sandboxGame && y < sandboxBottom - 40) {
    drawSandbox(x, y, columnW, sandboxBottom - y)
  }
  ctx.restore()
  const count = sandboxStarted ? Math.max(0, 3 - Math.floor((performance.now() - sandboxStarted) / 1000)) : 3
  const ready = count === 0 || !!sandboxGame?.endCondition
  if (ready) {
    drawRevealButton(x, area.y + area.h - 56, columnW, copy.common.goToShop, "dot", sandboxStarted + 200, () => {
      batch(() => {
        for (const item of picked) buyTile({ run, item, deck, reward: true })
        run.stage = "shop"
      })
      play("click")
    })
  } else {
    drawRewardTip(x, area.y + area.h - 48, columnW, copy.runReward.solvePuzzle, count)
  }
}

function drawRewardPaper() {
  const image = images.get("textures/2.webp")
  if (!image?.width) {
    ctx.fillStyle = "#f4efe4"
    ctx.fillRect(0, 0, viewW, viewH)
  } else {
    for (let y = 0; y < viewH; y += image.height) {
      for (let x = 0; x < viewW; x += image.width) paintImage(image, x, y, image.width, image.height)
    }
  }
  const wash = ctx.createLinearGradient(0, 0, 0, viewH)
  wash.addColorStop(0, hueAlpha(getHueColor("dot")("60"), 0.1))
  wash.addColorStop(1, hueAlpha(getHueColor("dot")("60"), 0.3))
  ctx.fillStyle = wash
  ctx.fillRect(0, 0, viewW, viewH)
}

function drawRewardTiles(x: number, y: number, w: number, items: TileItem[], selected: Set<string>) {
  if (!items.length) return 0
  const gap = 8
  const columns = Math.max(1, Math.min(items.length, Math.floor(w / 48)))
  const tileW = Math.min(44, (w - gap * (columns - 1)) / columns)
  const tileH = tileW * TILE_RATIO
  const rows = Math.ceil(items.length / columns)
  items.forEach((item, index) => {
    const col = index % columns
    const row = Math.floor(index / columns)
    const rowW = Math.min(columns, items.length - row * columns) * tileW + (Math.min(columns, items.length - row * columns) - 1) * gap
    const left = x + (w - rowW) / 2
    const wave = Math.sin((((performance.now() / 1000) + index) % 4) / 4 * Math.PI)
    const lifted = selected.has(item.cardId)
    ctx.save()
    ctx.globalAlpha *= lifted ? 1 : 0.4
    ctx.translate(left + col * (tileW + gap) + tileW / 2, y + row * (tileH + gap) + tileH / 2 - (lifted ? 8 : 4) * wave)
    ctx.rotate((lifted ? 5 : 3) * wave * Math.PI / 180)
    drawLooseTile(item.cardId, -tileW / 2, -tileH / 2, tileW)
    ctx.restore()
  })
  return rows * tileH + (rows - 1) * gap
}

function drawRewardTip(x: number, y: number, w: number, label: string, count: number) {
  const jump = Math.sin((performance.now() / 1000) * Math.PI * 2) * 5
  const opacity = count >= 3 ? 0.6 : count === 2 ? 0.4 : 0.2
  ctx.save()
  ctx.globalAlpha *= opacity
  ctx.fillStyle = getHueColor("dot")("30")
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `18px ${FONT}`
  ctx.fillText(`↑ ${label}`, x + w / 2, y + jump, w)
  ctx.restore()
}

function drawSandbox(x: number, y: number, w: number, h: number) {
  if (!sandboxDb || !sandboxGame) return
  const shade = getHueColor("dot")
  ctx.fillStyle = hueAlpha(shade("30"), 0.1)
  roundRect(ctx, x, y, w, h, 8)
  ctx.fill()
  const pad = 16
  const header = 56
  const innerW = w - pad * 2
  const fitted = Math.min(innerW / (4 + TILE_RATIO / 10), Math.max(8, h - header - 8) / (TILE_RATIO * 2.1))
  const tileW = Math.max(8, Math.min(48, fitted))
  const tileH = tileW * TILE_RATIO
  const side = tileH / 10
  const spanW = tileW * 4 + side
  const spanH = tileH * 2 + side
  const originX = x + (w - spanW) / 2 + side
  const originY = y + header + Math.max(0, (h - header - spanH) / 2) + side
  drawStat(x + 12, y + 6, Math.min(120, w * 0.4), text().common.points, String(sandboxGame.points), "bam", "sandbox-points")
  if (sandboxSuit === "rabbit") {
    drawStat(x + w - Math.min(120, w * 0.4) - 12, y + 8, Math.min(120, w * 0.4), text().common.coins, String(sandboxGame.coins), "crack", "sandbox-coins")
  }
  const placeOf = (tile: Tile): Placed => ({
    x: originX + (tile.x * tileW) / 2 - tile.z * side,
    y: originY + (tile.y * tileH) / 2 - tile.z * side,
    w: tileW,
    h: tileH,
    z: tile.z * 100 + tile.x * 2 + tile.y * 3,
  })
  const alive = sandboxDb.filterBy({ deleted: false }).map((tile) => ({ tile, box: placeOf(tile), fading: false }))
  const fading = sandboxDb
    .filterBy({ deleted: true })
    .filter((tile) => animations[tile.id]?.name === "deleted")
    .map((tile) => ({ tile, box: placeOf(tile), fading: true }))
  const shown = [...alive, ...fading].sort((a, b) => a.box.z - b.box.z)
  const shadows = getActiveShadows(sandboxDb)
  for (const item of shown) {
    if (item.fading) {
      drawPop(item.tile, item.box, { tileDb: sandboxDb, game: sandboxGame })
      continue
    }
    const free = isFree(sandboxDb, item.tile, sandboxGame)
    const material = getMaterial({ tile: item.tile, tileDb: sandboxDb, game: sandboxGame })
    drawTile(item.tile, item.box, {
      free,
      material,
      shadowed: shadows.has(getCard(item.tile.cardId).suit),
      tileDb: sandboxDb,
    })
    if (free && !sandboxGame.endCondition) {
      const depth = item.box.h / 10
      const tileId = item.tile.id
      hits.push({
        x: item.box.x,
        y: item.box.y,
        w: item.box.w + depth,
        h: item.box.h + depth,
        onTap: () => playSandboxTile(tileId),
      })
    }
  }
  const result = sandboxResult()
  if (!result) return
  const win = result === "win"
  ctx.fillStyle = hueAlpha(getHueColor(win ? "bam" : "crack")("40"), 0.8)
  roundRect(ctx, x, y, w, h, 8)
  ctx.fill()
  hits.push({ x, y, w, h, onTap: () => {} })
  ctx.fillStyle = getHueColor(win ? "bam" : "crack")("90")
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `22px ${FONT}`
  ctx.fillText(sandboxResultText(result), x + w / 2, y + h / 2 - 28, w - 24)
  const label = text().runReward.playAgain
  const bw = Math.min(180, w - 32)
  button(x + (w - bw) / 2, y + h / 2 + 8, bw, 40, label, () => resetSandbox(), win ? "#043a03" : "#3b0306")
}

function sandboxResult() {
  if (!sandboxGame) return ""
  if (!sandboxGame.endCondition) return ""
  if (sandboxGame.endCondition === "no-pairs") return "no-pairs"
  return sandboxGame.points === sandboxTarget ? "win" : "no-points"
}

function sandboxResultText(result: string) {
  const copy = text()
  if (result === "win") return copy.runReward.win
  if (result === "no-pairs") return copy.runReward.noPairs
  return fill(copy.runReward.noPoints, { points: sandboxGame?.points ?? 0, objective: sandboxTarget })
}

function drawShop() {
  const copy = text()
  rememberShop()
  drawShopPaper()
  const area = frameBox()
  const nextLabel = `${roundTitle(run.round + 1)} ›`
  ctx.font = `18px ${FONT}`
  const buttonW = Math.min(156, Math.max(112, ctx.measureText(nextLabel).width + 28))
  drawBoneButton(area.x, area.y, buttonW, 40, nextLabel, continueRun)
  const buyTop = area.y + 52
  const buyH = drawShopItems(area.x, buyTop, area.w)
  drawOwnedDeck(area.x, buyTop + buyH + 10, area.w, area.y + area.h - buyTop - buyH - 10)
  if (upgradeItem) drawUpgrade(upgradeItem)
  else drawShopTutorial()
}

function rememberShop() {
  const key = `${run.runId}-${run.round}`
  if (shopShown !== key) {
    shopShown = key
    shopAt = performance.now()
    deckScroll = 0
  }
  const rowKey = `${key}-${run.reroll}`
  if (shopRowKey !== rowKey) {
    shopRowKey = rowKey
    shopRowAt = performance.now()
  }
}

function drawShopPaper() {
  ctx.fillStyle = getHueColor("bone")("10")
  ctx.fillRect(0, 0, viewW, viewH)
  const image = images.get("textures/2.webp")
  if (!image?.width) return
  ctx.save()
  ctx.globalCompositeOperation = "hard-light"
  for (let y = 0; y < viewH; y += image.height) {
    for (let x = 0; x < viewW; x += image.width) paintImage(image, x, y, image.width, image.height)
  }
  ctx.restore()
}

function drawShopItems(x: number, y: number, w: number) {
  const copy = text()
  const items = generateItems(run, getRunLevels(run.runId)).filter((item) => item?.cardId)
  const frozen = !!run.freeze?.active
  const count = items.length + 2
  const pad = 10
  let gap = w > 560 ? 14 : 8
  let slotW = (w - pad * 2 - gap * (count - 1)) / count
  if (slotW < 34) {
    gap = 4
    slotW = (w - pad * 2 - gap * (count - 1)) / count
  }
  slotW = Math.min(60, Math.max(28, slotW))
  const rowW = count * slotW + (count - 1) * gap
  const rowX = x + (w - rowW) / 2
  const tileW = Math.min(46, (slotW - 2) / (1 + TILE_RATIO / 10))
  const tileH = tileW * TILE_RATIO
  const pairH = tileH * 1.1
  const titleH = 26
  const rowH = pairH + 8 + 18
  const rowY = y + pad + titleH + 14
  const areaH = rowY - y + rowH + pad
  ctx.fillStyle = hueAlpha(getHueColor("crack")("70"), 0.3)
  roundRect(ctx, x, y, w, areaH, 12)
  ctx.fill()
  ctx.fillStyle = getHueColor("crack")("30")
  ctx.textAlign = "left"
  ctx.textBaseline = "middle"
  ctx.font = `16px ${FONT}`
  ctx.fillText(copy.shop.buyTiles, x + pad, y + pad + titleH / 2, w * 0.42)
  ctx.font = `13px ${FONT}`
  const money = `$${run.money}`
  const pillW = Math.max(32, ctx.measureText(money).width + 14)
  const right = x + w - pad
  drawCoinsPill(right - pillW, y + pad + (titleH - 18) / 2, money)
  ctx.fillStyle = getHueColor("crack")("30")
  ctx.textAlign = "right"
  ctx.textBaseline = "middle"
  ctx.font = `14px ${FONT}`
  ctx.fillText(copy.common.coins, right - pillW - 6, y + pad + titleH / 2)

  items.forEach((item, index) => {
    const same = deck.filterBy({ cardId: item.cardId })
    const upgrading = getCard(item.cardId).colors.some((color) => getNextMaterial(same, color) !== "bone")
    const remain = remainingCopies(run, item.cardId)
    const stocked = remain > 0 && !run.items.some((owned) => owned.id === item.id)
    drawShopSlot({
      id: item.id,
      index,
      x: rowX + index * (slotW + gap),
      y: rowY,
      w: slotW,
      h: rowH,
      tileW,
      pairH,
      disabled: frozen || !stocked || item.cost > run.money || deck.size >= DECK_CAPACITY,
      frozen,
      selected: upgradeItem?.id === item.id,
      pulse: upgrading && !frozen && stocked,
      cost: item.cost,
      remain,
      onTap: () => {
        if (stocked) onShopItem(item)
      },
      spotlight: run.tutorialStep === 1 && index === 0,
      paint: (left, top, fade) => drawTilePair(item.cardId, left, top, tileW, "bone", fade),
    })
  })
  const action = (offset: number, id: string, hue: AccentHue, kind: "dice" | "snow", cost: number, disabled: boolean, selected: boolean, onTap: () => void, spotlight: boolean) => {
    drawShopSlot({
      id,
      index: items.length + offset,
      x: rowX + (items.length + offset) * (slotW + gap),
      y: rowY,
      w: slotW,
      h: rowH,
      tileW,
      pairH,
      disabled,
      frozen: false,
      selected,
      pulse: false,
      cost,
      onTap,
      spotlight,
      paint: (left, top) => drawShopIcon(left, top, tileW, tileH, hue, kind),
    })
  }
  action(0, "reroll", "bam", "dice", REROLL_COST, run.money < REROLL_COST, false, () => rerollShop(), run.tutorialStep === 2)
  action(1, "freeze", "dot", "snow", 0, false, frozen, () => freezeShop(), run.tutorialStep === 3)
  return areaH
}

function drawRemainBadge(right: number, y: number, count: number) {
  const label = `剩${count}`
  ctx.save()
  ctx.font = `bold 10px ${FONT}`
  const width = ctx.measureText(label).width + 8
  const height = 14
  const x = right - width
  ctx.fillStyle = "rgba(18,12,8,0.82)"
  roundRect(ctx, x, y, width, height, 7)
  ctx.fill()
  ctx.fillStyle = "#fff3c4"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(label, x + width / 2, y + height / 2)
  ctx.restore()
}

function drawShopSlot(slot: {
  id: string
  index: number
  x: number
  y: number
  w: number
  h: number
  tileW: number
  pairH: number
  disabled: boolean
  frozen: boolean
  selected: boolean
  pulse: boolean
  cost: number
  remain?: number
  onTap: () => void
  spotlight?: boolean
  paint: (x: number, y: number, fade: number) => void
}) {
  const bob = shopBob(slot.index)
  const slide = shopSlide(slot.index)
  const tilt = slot.selected ? 0 : tiltOf(slot.id) + bob.rot
  const scale = (slot.selected ? 1.12 : 1) * (slot.pulse ? 1 + 0.045 * Math.sin(performance.now() / 220) : 1)
  const fade = slot.disabled ? 0.72 : 1
  const visualW = slot.tileW * (1 + TILE_RATIO / 10)
  const left = slot.x + (slot.w - visualW) / 2
  ctx.save()
  ctx.globalAlpha = fade
  const cx = slot.x + slot.w / 2
  const cy = slot.y + slot.pairH / 2
  ctx.translate(cx + slide, cy + bob.dy)
  ctx.rotate((tilt * Math.PI) / 180)
  ctx.scale(scale, scale)
  ctx.translate(-cx, -cy)
  slot.paint(left, slot.y, fade)
  if (slot.frozen) {
    ctx.globalAlpha = 0.34 * fade
    ctx.fillStyle = "#8ec0ea"
    roundRect(ctx, slot.x, slot.y - 2, slot.w, slot.pairH + 4, 8)
    ctx.fill()
  }
  ctx.globalAlpha = fade
  const cost = `$${slot.cost}`
  ctx.font = `13px ${FONT}`
  const pillW = Math.max(28, ctx.measureText(cost).width + 14)
  drawCoinsPill(slot.x + (slot.w - pillW) / 2, slot.y + slot.pairH + 8, cost)
  ctx.restore()
  if (slot.remain != null) drawRemainBadge(slot.x + slot.w, slot.y, slot.remain)
  hits.push({ x: slot.x, y: slot.y, w: slot.w, h: slot.h, onTap: slot.onTap })
  if (!slot.spotlight) return
  noteTutorialFocus({ x: slot.x - 4, y: slot.y - 8, w: slot.w + 8, h: slot.h + 10 }, () => {
    drawShopSlot({ ...slot, spotlight: false })
  })
}

function drawOwnedDeck(x: number, y: number, w: number, h: number) {
  if (h < 36) return
  const copy = text()
  ctx.fillStyle = hueAlpha(getHueColor("dot")("70"), 0.3)
  roundRect(ctx, x, y, w, h, 12)
  ctx.fill()
  const pad = 10
  ctx.fillStyle = getHueColor("dot")("30")
  ctx.textAlign = "left"
  ctx.textBaseline = "middle"
  ctx.font = `16px ${FONT}`
  ctx.fillText(
    `${copy.common.yourDeck} (${deck.all.length * 2} / ${DECK_CAPACITY})`,
    x + pad,
    y + 18,
    w - pad * 2,
  )
  const view = { x: x + pad, y: y + 34, w: w - pad * 2, h: Math.max(0, h - 44) }
  deckView = view
  const owned = sortedDeckTiles()
  if (!owned.length || view.h < 8) {
    deckScrollMax = 0
    return
  }
  const gapX = 2
  const gapY = 6
  const tileW = Math.max(22, Math.min(40, (view.w - 6 * gapX) / 7 / (1 + TILE_RATIO / 10)))
  const spanW = tileW * (1 + TILE_RATIO / 10)
  const spanH = tileW * TILE_RATIO * 1.1
  const cols = Math.max(1, Math.floor((view.w + gapX) / (spanW + gapX)))
  const rows = Math.ceil(owned.length / cols)
  const contentH = rows * spanH + Math.max(0, rows - 1) * gapY
  deckScrollMax = Math.max(0, contentH - view.h)
  deckScroll = Math.min(deckScroll, deckScrollMax)
  ctx.save()
  ctx.beginPath()
  ctx.rect(view.x, view.y, view.w, view.h)
  ctx.clip()
  owned.forEach((tile, index) => {
    const col = index % cols
    const row = Math.floor(index / cols)
    const px = view.x + col * (spanW + gapX)
    const py = view.y + row * (spanH + gapY) - deckScroll
    if (py > view.y + view.h + 8 || py + spanH < view.y - 8) return
    const fall = deckFall(index, spanW, spanH)
    if (fall?.alpha === 0) return
    ctx.save()
    if (fall) {
      ctx.translate(px + spanW / 2, py + spanH / 2)
      ctx.translate(fall.dx, fall.dy)
      ctx.scale(fall.scale, fall.scale)
      ctx.translate(-(px + spanW / 2), -(py + spanH / 2))
    }
    drawTilePair(tile.cardId, px, py, tileW, tile.material, fall?.alpha ?? 1)
    ctx.restore()
  })
  ctx.restore()
  if (deckScrollMax > 0) {
    const thumbH = Math.max(28, view.h * (view.h / contentH))
    const thumbY = view.y + (view.h - thumbH) * (deckScroll / deckScrollMax)
    ctx.fillStyle = hueAlpha(getHueColor("dot")("30"), 0.55)
    roundRect(ctx, view.x + view.w - 4, thumbY, 3, thumbH, 2)
    ctx.fill()
  }
}

function sortedDeckTiles() {
  const order: Record<string, number> = {}
  getRunLevels(run.runId).forEach((level, index) => {
    for (const item of level.tileItems) {
      const suit = getCard(item.cardId).suit
      if (!(suit in order)) order[suit] = index
    }
  })
  return [...deck.all].sort((a, b) => {
    const left = getCard(a.cardId)
    const right = getCard(b.cardId)
    const orderDelta = (order[left.suit] ?? 99) - (order[right.suit] ?? 99)
    if (orderDelta !== 0) return orderDelta
    if (left.suit !== right.suit) return left.suit < right.suit ? -1 : 1
    if (left.rank === right.rank) return 0
    return left.rank < right.rank ? -1 : 1
  })
}

function drawTilePair(
  cardId: string,
  x: number,
  y: number,
  width: number,
  material: ReturnType<typeof getMaterial> = "bone",
  fade = 1,
) {
  const side = (width * TILE_RATIO) / 10
  drawLooseTile(cardId, x + side, y + side, width, material, fade)
  drawLooseTile(cardId, x, y, width, material, fade)
}

function drawShopIcon(
  x: number,
  y: number,
  tileW: number,
  tileH: number,
  hue: AccentHue,
  kind: "dice" | "snow",
) {
  const size = Math.min(tileW, 45)
  const ix = x + (tileW - size) / 2
  const iy = y + Math.max(0, (tileH - size) / 2)
  const shade = getHueColor(hue)
  const gradient = ctx.createLinearGradient(ix, iy, ix, iy + size)
  gradient.addColorStop(0, hueAlpha(shade("50"), 0.65))
  gradient.addColorStop(1, hueAlpha(shade("40"), 0.95))
  ctx.fillStyle = gradient
  roundRect(ctx, ix, iy, size, size, 8)
  ctx.fill()
  ctx.strokeStyle = shade("30")
  ctx.lineWidth = 1
  ctx.stroke()
  const ink = shade("90")
  if (kind === "dice") drawDice(ix + size / 2, iy + size / 2, size, ink)
  else drawSnowflake(ix + size / 2, iy + size / 2, size, ink)
}

function drawDice(cx: number, cy: number, size: number, ink: string) {
  ctx.save()
  ctx.strokeStyle = ink
  ctx.fillStyle = ink
  ctx.lineWidth = Math.max(1.2, size * 0.06)
  const arm = size * 0.22
  roundRect(ctx, cx - arm, cy - arm, arm * 2, arm * 2, 3)
  ctx.stroke()
  const radius = Math.max(1, size * 0.055)
  const step = arm * 0.5
  for (const [dx, dy] of [
    [-step, -step],
    [step, -step],
    [0, 0],
    [-step, step],
    [step, step],
  ] as const) {
    ctx.beginPath()
    ctx.arc(cx + dx, cy + dy, radius, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function drawSnowflake(cx: number, cy: number, size: number, ink: string) {
  ctx.save()
  ctx.strokeStyle = ink
  ctx.lineWidth = Math.max(1.2, size * 0.07)
  ctx.lineCap = "round"
  const arm = size * 0.34
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 - Math.PI / 2
    const x2 = cx + Math.cos(angle) * arm
    const y2 = cy + Math.sin(angle) * arm
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(x2, y2)
    ctx.stroke()
    const bx = cx + Math.cos(angle) * arm * 0.62
    const by = cy + Math.sin(angle) * arm * 0.62
    for (const turn of [-0.7, 0.7]) {
      ctx.beginPath()
      ctx.moveTo(bx, by)
      ctx.lineTo(
        bx + Math.cos(angle + turn) * arm * 0.28,
        by + Math.sin(angle + turn) * arm * 0.28,
      )
      ctx.stroke()
    }
  }
  ctx.restore()
}

function drawCoinsPill(x: number, y: number, label: string) {
  const crack = getHueColor("crack")
  ctx.font = `13px ${FONT}`
  const w = Math.max(28, ctx.measureText(label).width + 14)
  const h = 18
  const gradient = ctx.createLinearGradient(x, y, x, y + h)
  gradient.addColorStop(0, hueAlpha(crack("50"), 0.85))
  gradient.addColorStop(1, hueAlpha(crack("40"), 0.95))
  ctx.fillStyle = gradient
  roundRect(ctx, x, y, w, h, 9)
  ctx.fill()
  ctx.strokeStyle = crack("30")
  ctx.lineWidth = 1
  ctx.stroke()
  ctx.fillStyle = crack("90")
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(label, x + w / 2, y + h / 2)
  return w
}

function drawBoneButton(x: number, y: number, w: number, h: number, label: string, onTap: () => void) {
  const shade = getHueColor("bone")
  const gradient = ctx.createLinearGradient(x, y, x, y + h)
  gradient.addColorStop(0, hueAlpha(shade("60"), 0.9))
  gradient.addColorStop(1, hueAlpha(shade("50"), 0.98))
  ctx.fillStyle = gradient
  roundRect(ctx, x, y, w, h, 10)
  ctx.fill()
  ctx.strokeStyle = shade("30")
  ctx.lineWidth = 1
  ctx.stroke()
  ctx.fillStyle = shade("90")
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `18px ${FONT}`
  ctx.fillText(label, x + w / 2, y + h / 2, w - 16)
  hits.push({ x, y, w, h, onTap })
}

function shopBob(index: number) {
  const phase = ((((performance.now() / 1000) - index) % 4) + 4) % 4
  const wave = Math.sin((phase / 4) * Math.PI)
  return { dy: -5 * wave, rot: 3 * wave }
}

function shopSlide(index: number) {
  const t = (performance.now() - shopRowAt - index * 50) / 100
  if (t >= 1) return 0
  if (t <= 0) return -36
  return -36 * (1 - t)
}

function tiltOf(id: string) {
  let value = shopTilt.get(id)
  if (value === undefined) {
    value = 5 - Math.random() * 10
    shopTilt.set(id, value)
  }
  return value
}

function deckFall(index: number, spanW: number, spanH: number) {
  const t = (performance.now() - shopAt - index * 15) / 400
  if (t >= 1) return null
  if (t <= 0) return { dx: -spanW * 0.45, dy: -spanH * 0.65, scale: 1.3, alpha: 0 }
  const eased = bounceEase(Math.min(1, t))
  return {
    dx: -spanW * 0.45 * (1 - eased),
    dy: -spanH * 0.65 * (1 - eased),
    scale: 1.3 - 0.3 * eased,
    alpha: Math.min(1, Math.max(0, eased)),
  }
}

function shopTutorialLines() {
  const copy = text().tutorial
  const step = run.tutorialStep
  if (step === 1) return [copy.shop1]
  if (step === 2) return [copy.shop2]
  if (step === 3) return [copy.shop3]
  if (step === 4) return [copy.material1]
  return []
}

function drawShopTutorial() {
  const lines = shopTutorialLines()
  if (!lines.length) return
  const tail = run.tutorialStep === 4 ? 116 : 0
  drawTutorialWash(`shop-${run.tutorialStep}`, lines, () => {
    run.tutorialStep = Number(run.tutorialStep) + 1
  }, tail, run.tutorialStep === 4 ? (y) => drawMaterialLesson(y) : undefined)
}

function drawMaterialLesson(y: number) {
  drawFusionRow(y, ["bone", "bone", "bone", "topaz"])
  drawFusionRow(y + 62, ["topaz", "topaz", "topaz", "sapphire"])
}

function drawFusionRow(y: number, materials: ReturnType<typeof getMaterial>[]) {
  const tileW = 32
  const tileH = tileW * TILE_RATIO
  const gap = 6
  const markW = 16
  const total = materials.length * tileW + (materials.length - 1) * (gap * 2 + markW)
  let x = (viewW - total) / 2
  materials.forEach((material, index) => {
    if (index > 0) {
      ctx.fillStyle = getHueColor("bone")("10")
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.font = `22px ${FONT}`
      ctx.fillText(index === materials.length - 1 ? "=" : "+", x + gap + markW / 2, y + tileH / 2)
      x += gap * 2 + markW
    }
    ctx.save()
    ctx.translate(x + tileW / 2, y + tileH / 2)
    ctx.rotate((5 * Math.PI) / 180)
    ctx.translate(-tileW / 2, -tileH / 2)
    drawLooseTile("dot1", 0, 0, tileW, material)
    ctx.restore()
    x += tileW
  })
}

function onShopItem(item: TileItem) {
  if (run.freeze?.active || item.cost > run.money || deck.size >= DECK_CAPACITY) return
  const same = deck.filterBy({ cardId: item.cardId })
  const upgrading = getCard(item.cardId).colors.some((color) => getNextMaterial(same, color) !== "bone")
  run.tutorialStep = Number(run.tutorialStep) + 1
  if (!upgrading) {
    try {
      buyTile({ run, item, deck })
    } catch {
      return
    }
    return
  }
  upgradeItem = item
}

function drawUpgrade(item: TileItem) {
  const copy = text()
  const colors = getCard(item.cardId).colors
  const cols = viewW >= 360 ? 2 : 1
  const rows = Math.ceil(colors.length / cols)
  const w = Math.min(440, viewW - 32)
  const h = Math.min(viewH - 32, 108 + rows * 60 + 64)
  const x = (viewW - w) / 2
  const y = Math.max(16, (viewH - h) / 2)
  hits.push({ x, y, w, h, onTap: () => {} })
  panel(x, y, w, h)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `24px ${FONT}`
  ctx.fillText(copy.shop.upgrade.title, x + w / 2, y + 36, w - 24)
  const same = deck.filterBy({ cardId: item.cardId })
  const gridBox = { x: x + 16, y: y + 64, w: w - 32, h: rows * 60 }
  const cells = grid(colors.length, gridBox, 8, cols)
  colors.forEach((color, index) => {
    const material = getNextMaterial(same, color)
    const label = `${copy.color[color]} ${copy.material[material]}`
    const cell = cells[index]!
    button(cell.x, cell.y, cell.w, Math.min(52, cell.h), label, () => {
      try {
        upgradeTile({ run, item, deck, path: color })
      } catch {
        return
      }
      upgradeItem = null
    }, "#3b9a36")
  })
  const bw = Math.min(140, w - 32)
  button(x + (w - bw) / 2, y + h - 56, bw, 44, copy.common.close, () => {
    upgradeItem = null
    play("click")
  }, "#4c4635")
}

function rerollShop() {
  if (REROLL_COST > run.money) return
  batch(() => {
    run.tutorialStep = Number(run.tutorialStep) + 1
    if (run.freeze && !run.freeze.active) run.freeze = undefined
    run.money -= REROLL_COST
    run.reroll += 1
  })
  play("dice")
}

function freezeShop() {
  run.tutorialStep = Number(run.tutorialStep) + 1
  play("freeze")
  if (run.freeze) {
    run.freeze.active = !run.freeze.active
    return
  }
  run.freeze = { round: run.round, reroll: run.reroll, active: true }
}

function continueRun() {
  const previousKey = `${run.runId}-${run.round}`
  batch(() => {
    run.stage = "game"
    run.round += 1
    initializeTileState(previousKey, deck.all, tiles)
    setMutable(game, initialGameState(previousKey))
  })
  upgradeItem = null
  play("click")
}

function drawEnd() {
  const copy = text()
  const box = sheet(480)
  panel(box.x, box.y, box.w, box.h)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `36px ${FONT}`
  ctx.fillText(copy.end.title, box.x + box.w / 2, box.y + box.h * 0.16, box.w - 32)
  ctx.font = `20px ${FONT}`
  ctx.fillText(copy.end.subtitle, box.x + box.w / 2, box.y + box.h * 0.26, box.w - 32)
  ctx.fillText(`${copy.end.totalPoints} ${run.totalPoints}`, box.x + box.w / 2, box.y + box.h * 0.36, box.w - 32)
  ctx.fillText(`${copy.end.attempts} ${run.attempts + 1}`, box.x + box.w / 2, box.y + box.h * 0.44, box.w - 32)
  ctx.fillText(`${copy.end.difficulty} ${copy.mode[run.difficulty].tag}`, box.x + box.w / 2, box.y + box.h * 0.52, box.w - 32)
  const bw = Math.min(240, box.w - 48)
  button(box.x + (box.w - bw) / 2, box.y + box.h - 88, bw, 52, copy.end.newAdventure, () => {
    view = "new"
    play("click")
  }, "#3b9a36")
}

function drawLooseTile(
  cardId: string,
  x: number,
  y: number,
  width: number,
  material: ReturnType<typeof getMaterial> = "bone",
  fade = 1,
) {
  const height = width * TILE_RATIO
  const image = images.get(`tiles/${cardId}.webp`) ?? images.get(`tiles/${cardId}1.webp`)
  drawTileBlock(x, y, width, height, material, fade)
  if (image?.width) {
    const padX = Math.max(1, width * 0.05)
    const padY = padX * TILE_RATIO
    ctx.save()
    ctx.globalAlpha = fade
    paintImage(image, x + padX, y + padY, width - padX * 2, height - padY * 2)
    ctx.restore()
  }
}

function noteTutorialFocus(box: Box, paint: () => void) {
  tutorialHighlight = box
  tutorialReplay = paint
}

function noteTutorial(key: string) {
  if (tutorialKey === key) return
  tutorialKey = key
  tutorialAt = performance.now()
}

function tutorialTextBias() {
  if (!tutorialHighlight) return 0
  const mid = tutorialHighlight.y + tutorialHighlight.h / 2
  if (mid < viewH * 0.38) return viewH * 0.06
  if (mid > viewH * 0.62) return -viewH * 0.08
  return 0
}

type TutorialPiece = { text: string; hue?: AccentHue }

function tutorialPieces(source: string): TutorialPiece[] {
  const pieces: TutorialPiece[] = []
  const pattern = /<span class=\{\{(\w+)\}\}>([\s\S]*?)<\/span>/g
  let cursor = 0
  let match = pattern.exec(source)
  while (match) {
    const index = match.index
    if (index > cursor) pieces.push({ text: source.slice(cursor, index) })
    const name = match[1]
    const hue = name === "crackClass" || name === "whatajongClass" ? "crack" : name === "bamClass" ? "bam" : name === "dotClass" ? "dot" : undefined
    if (match[2]) pieces.push({ text: match[2], hue })
    cursor = index + match[0].length
    match = pattern.exec(source)
  }
  if (cursor < source.length) pieces.push({ text: source.slice(cursor) })
  return pieces
}

function canBreakBefore(ch: string) {
  const code = ch.codePointAt(0) ?? 0
  return (
    (code >= 0x2e80 && code <= 0x9fff) ||
    (code >= 0xf900 && code <= 0xfaff) ||
    (code >= 0xff00 && code <= 0xffef) ||
    (code >= 0x20000 && code <= 0x2fa1f)
  )
}

function wrapTutorial(pieces: TutorialPiece[], maxWidth: number) {
  const tokens: TutorialPiece[] = []
  const sticky = /^[，。！？、；：」』）】》…·,.!?;:)\]}]$/
  for (const piece of pieces) {
    let word = ""
    const pushWord = () => {
      if (!word) return
      tokens.push({ text: word, hue: piece.hue })
      word = ""
    }
    for (const ch of piece.text) {
      if (/\s/.test(ch) || canBreakBefore(ch)) {
        pushWord()
        tokens.push({ text: ch, hue: piece.hue })
        continue
      }
      word += ch
    }
    pushWord()
  }
  const lines: { pieces: TutorialPiece[]; width: number }[] = []
  let current: TutorialPiece[] = []
  let width = 0
  const flush = () => {
    while (current[0] && !current[0].text.trim()) current.shift()
    while (current.length && !current[current.length - 1]!.text.trim()) current.pop()
    if (!current.length) {
      width = 0
      return
    }
    const merged: TutorialPiece[] = []
    for (const piece of current) {
      const last = merged[merged.length - 1]
      if (last && last.hue === piece.hue) last.text += piece.text
      else merged.push({ text: piece.text, hue: piece.hue })
    }
    lines.push({
      pieces: merged,
      width: merged.reduce((sum, piece) => sum + ctx.measureText(piece.text).width, 0),
    })
    current = []
    width = 0
  }
  for (const token of tokens) {
    const tokenWidth = ctx.measureText(token.text).width
    const overflow = width > 0 && width + tokenWidth > maxWidth
    if (overflow && sticky.test(token.text)) {
      current.push(token)
      width += tokenWidth
      continue
    }
    if (overflow && tokenWidth <= maxWidth) flush()
    if (tokenWidth <= maxWidth) {
      if (!token.text.trim() && !current.length) continue
      current.push(token)
      width += tokenWidth
      continue
    }
    let rest = token.text
    while (rest) {
      let count = rest.length
      const room = width > 0 ? maxWidth - width : maxWidth
      while (count > 1 && ctx.measureText(rest.slice(0, count)).width > room) count -= 1
      if (ctx.measureText(rest.slice(0, count)).width > room) {
        if (current.length) {
          flush()
          continue
        }
        count = 1
      }
      const slice = rest.slice(0, count)
      current.push({ text: slice, hue: token.hue })
      width += ctx.measureText(slice).width
      rest = rest.slice(count)
      if (rest) flush()
    }
  }
  flush()
  return lines
}

function drawTutorialCopy(paragraphs: string[], maxWidth: number, tail: number): Box {
  const size = viewW >= 800 ? 40 : viewW >= 520 ? 32 : 24
  const lineH = size * 1.3
  const gap = viewW >= 520 ? 32 : 24
  ctx.font = `${size}px ${FONT}`
  ctx.textAlign = "left"
  ctx.textBaseline = "middle"
  const blocks = paragraphs.map((paragraph) => wrapTutorial(tutorialPieces(paragraph), maxWidth))
  const textH =
    blocks.reduce((sum, lines) => sum + Math.max(lines.length, 1) * lineH, 0) +
    gap * Math.max(0, blocks.length - 1)
  const total = textH + (tail > 0 ? 20 + tail : 0)
  let y = (viewH - total) / 2 + tutorialTextBias()
  if (tutorialHighlight && y < tutorialHighlight.y + tutorialHighlight.h + 16 && y + textH > tutorialHighlight.y - 16) {
    const above = tutorialHighlight.y - 24 - total
    y = above >= 16 ? above : tutorialHighlight.y + tutorialHighlight.h + 24
  }
  y = Math.max(16, Math.min(y, Math.max(16, viewH - total - 16)))
  const top = y
  const bone = getHueColor("bone")("10")
  blocks.forEach((lines, blockIndex) => {
    if (blockIndex > 0) y += gap
    for (const line of lines) {
      let x = (viewW - line.width) / 2
      for (const piece of line.pieces) {
        ctx.fillStyle = piece.hue ? getHueColor(piece.hue)("40") : bone
        ctx.fillText(piece.text, x, y + lineH / 2)
        x += ctx.measureText(piece.text).width
      }
      y += lineH
    }
  })
  const widths = blocks.flatMap((lines) => lines.map((line) => line.width))
  const used = widths.length ? Math.max(...widths) : maxWidth
  const boxW = Math.min(maxWidth, Math.max(used, 40))
  return { x: (viewW - boxW) / 2, y: top, w: boxW, h: textH }
}

function drawTutorialArrow(target: Box, textBox: Box) {
  const tx = target.x + target.w / 2
  const ty = target.y + target.h / 2
  const fromX = textBox.x + textBox.w / 2
  const fromY = textBox.y + textBox.h / 2
  const dx = tx - fromX
  const dy = ty - fromY
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const exit = Math.min(
    Math.abs(ux) < 0.001 ? Number.POSITIVE_INFINITY : textBox.w / 2 / Math.abs(ux),
    Math.abs(uy) < 0.001 ? Number.POSITIVE_INFINITY : textBox.h / 2 / Math.abs(uy),
  )
  const startX = fromX + ux * (exit + 12)
  const startY = fromY + uy * (exit + 12)
  const pull = Math.min(34, len * 0.16)
  const endX = tx - ux * pull
  const endY = ty - uy * pull
  if (Math.hypot(endX - startX, endY - startY) < 18) return
  const bend = Math.min(64, Math.hypot(endX - startX, endY - startY) * 0.22)
  const cx = (startX + endX) / 2 - uy * bend
  const cy = (startY + endY) / 2 + ux * bend
  ctx.save()
  ctx.strokeStyle = "#222221"
  ctx.fillStyle = "#222221"
  ctx.lineWidth = 5
  ctx.lineCap = "round"
  ctx.beginPath()
  ctx.moveTo(startX, startY)
  ctx.quadraticCurveTo(cx, cy, endX, endY)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(startX, startY, 4.5, 0, Math.PI * 2)
  ctx.fill()
  const tangent = Math.hypot(endX - cx, endY - cy) || 1
  const hx = (endX - cx) / tangent
  const hy = (endY - cy) / tangent
  ctx.beginPath()
  ctx.moveTo(endX + hx * 2, endY + hy * 2)
  ctx.lineTo(endX - hx * 16 - hy * 8, endY - hy * 16 + hx * 8)
  ctx.lineTo(endX - hx * 16 + hy * 8, endY - hy * 16 - hx * 8)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function drawTutorialWash(
  key: string,
  paragraphs: string[],
  onTap: () => void,
  tail = 0,
  paintTail?: (y: number) => void,
) {
  noteTutorial(key)
  const fade = easeInOut(Math.min(1, (performance.now() - tutorialAt) / 1000))
  ctx.save()
  ctx.globalAlpha = fade
  const cx = viewW / 2
  const cy = viewH / 2
  const radius = Math.max(viewW, viewH) * 0.72
  const wash = ctx.createRadialGradient(cx, cy, radius * 0.18, cx, cy, radius)
  wash.addColorStop(0, "rgba(255,255,255,0.95)")
  wash.addColorStop(0.3, "rgba(255,255,255,0.95)")
  wash.addColorStop(1, "rgba(255,255,255,0.6)")
  ctx.fillStyle = wash
  ctx.fillRect(0, 0, viewW, viewH)
  const textBox = drawTutorialCopy(paragraphs, Math.min(640, Math.max(120, viewW - 64)), tail)
  if (paintTail) paintTail(textBox.y + textBox.h + 20)
  if (tutorialHighlight) drawTutorialArrow(tutorialHighlight, textBox)
  ctx.restore()
  hits.push({ x: 0, y: 0, w: viewW, h: viewH, onTap })
  tutorialReplay?.()
}

function drawOverlay(message: string, onTap: () => void, reserve = 0): Box {
  const area = frameBox()
  ctx.fillStyle = "rgba(255,250,243,0.82)"
  ctx.fillRect(0, 0, viewW, viewH)
  const lines = message.split("\n").length
  const w = Math.min(area.w, 480)
  const h = Math.min(area.h - 8, Math.max(160, lines * 28 + 48 + reserve))
  const x = area.x + (area.w - w) / 2
  const y = area.y + Math.max(0, (area.h - h) / 2)
  panel(x, y, w, h)
  wrapText(message, x + 20, y + 20, w - 40, 28, "20px")
  hits.push({ x: 0, y: 0, w: viewW, h: viewH, onTap })
  return { x, y, w, h }
}

function panel(x: number, y: number, w: number, h: number) {
  ctx.fillStyle = "rgba(255,250,243,0.92)"
  roundRect(ctx, x, y, w, h, 16)
  ctx.fill()
}

function button(
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  onTap: () => void,
  fillColor: string,
) {
  ctx.fillStyle = fillColor
  roundRect(ctx, x, y, w, h, 10)
  ctx.fill()
  ctx.fillStyle = "#fffaf3"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `18px ${FONT}`
  ctx.fillText(label, x + w / 2, y + h / 2, w - 16)
  hits.push({ x, y, w, h, onTap })
}

function wrapText(
  message: string,
  x: number,
  y: number,
  width: number,
  lineHeight: number,
  fontSize: string,
  color = "#3a2a1a",
) {
  ctx.fillStyle = color
  ctx.textAlign = "left"
  ctx.textBaseline = "top"
  ctx.font = `${fontSize} ${FONT}`
  const lines = message.split("\n")
  let cursor = y
  for (const line of lines) {
    let rest = line
    while (rest.length > 0) {
      let count = rest.length
      while (count > 1 && ctx.measureText(rest.slice(0, count)).width > width) count -= 1
      ctx.fillText(rest.slice(0, count), x, cursor)
      rest = rest.slice(count)
      cursor += lineHeight
    }
    if (line.length === 0) cursor += lineHeight
  }
}

function roundRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2))
  context.beginPath()
  context.moveTo(x + radius, y)
  context.arcTo(x + w, y, x + w, y + h, radius)
  context.arcTo(x + w, y + h, x, y + h, radius)
  context.arcTo(x, y + h, x, y, radius)
  context.arcTo(x, y, x + w, y, radius)
  context.closePath()
}

if (typeof wx !== "undefined") boot()

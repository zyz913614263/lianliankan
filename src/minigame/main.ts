import { en } from "@/i18n/en"
import { es } from "@/i18n/es"
import { resolveLocale } from "@/i18n/locale"
import { zh } from "@/i18n/zh"
import {
  type Tile,
  getActiveShadows,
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
  opacity,
  selectTile,
} from "@/lib/game"
import { getHueColor, hueFromMaterial } from "@/styles/colors"
import { shuffle } from "@/lib/rand"
import { createGlobalState } from "@/state/globalState"
import { createGameState, initialGameState } from "@/state/gameState"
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
  roundPersistentKey,
  upgradeTile,
} from "@/state/runState"
import { createDeckState, initializeDeckState } from "@/state/deckState"
import { createTileState, initializeTileState } from "@/state/tileState"
import { nanoid } from "nanoid"
import Rand from "rand-seed"
import { uniqueBy } from "remeda"
import { batch, createRoot } from "solid-js"
import { bindVolumes, play, playMusic, syncMusicVolume } from "./audio"

const TILE_RATIO = 13 / 9
const DECK_CAPACITY = 163
let FONT = '"Microsoft YaHei", "PingFang SC", sans-serif'
const DICTS = { zh, en, es } as const

type View = "home" | "help" | "settings" | "new" | "play"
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
let status = "正在加载牌面和音效…"
let booted = false
let view: View = "home"
let helpStep = 0
let upgradeItem: TileItem | null = null
let rewardKey = ""
let rewardItems: TileItem[] = []
let hits: Hit[] = []
let boardCache: BoardMetrics | null = null
let lastTap = 0
const images = new Map<string, WechatMinigame.Image>()

let run: ReturnType<typeof createRunState>
let game: ReturnType<typeof createGameState>
let deck: ReturnType<typeof createDeckState>
let tiles: ReturnType<typeof createTileState>
let globalState: ReturnType<typeof createGlobalState>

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

  wx.onTouchStart((event) => {
    const touch = event.touches[0]
    if (!touch || !booted) return
    const now = Date.now()
    if (now - lastTap < 280) return
    lastTap = now
    const x = touch.x ?? touch.clientX
    const y = touch.y ?? touch.clientY
    const hit = [...hits]
      .reverse()
      .find(
        (box) =>
          x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h,
      )
    if (!hit) {
      upgradeItem = null
      return
    }
    hit.onTap()
  })
}

function loadAssets(name: string) {
  const task = wx.loadSubpackage({
    name,
    success() {
      for (const [file, packed] of Object.entries(__ASSET_PACK__)) {
        const image = wx.createImage()
        image.onload = () => {}
        image.onerror = () => {}
        image.src = `package-assets/${packed}`
        images.set(file, image)
      }
      try {
        const family = wx.loadFont("fonts/BraveGates.ttf")
        if (family) {
          FONT = `"${family}", "Microsoft YaHei", "PingFang SC", sans-serif`
        }
      } catch {
        // 字体只在主包白名单内可加载，失败时继续用系统字体。
      }
      createRoot(startGame)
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
    progress = res.progress
    if (!booted) drawLoading()
  })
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
  dpr = info.pixelRatio || 1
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
  ctx.fillText("Whatajong", viewW / 2, viewH / 2 - 36)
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
}

function draw() {
  hits = []
  boardCache = null
  const song = view === "play" && run.stage === "game" ? "game" : "music"
  playMusic(song)
  drawCover(view === "play" ? backgroundFile() : "backgrounds/0.webp")
  if (view === "home") drawHome()
  else if (view === "help") drawHelp()
  else if (view === "settings") drawSettings()
  else if (view === "new") drawNewRun()
  else drawPlay()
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

function backgroundFile() {
  const rnd = new Rand(`${run.runId}-${run.round}`)
  return `backgrounds/${Math.floor(rnd.next() * 4)}.webp`
}

function drawCover(file: string) {
  const image = images.get(file)
  if (!image?.width) {
    ctx.fillStyle = "#f4efe4"
    ctx.fillRect(0, 0, viewW, viewH)
    return
  }
  const scale = Math.max(viewW / image.width, viewH / image.height)
  const w = image.width * scale
  const h = image.height * scale
  paintImage(image, (viewW - w) / 2, (viewH - h) / 2, w, h)
  ctx.fillStyle = "rgba(255,250,243,0.28)"
  ctx.fillRect(0, 0, viewW, viewH)
}

function drawHome() {
  const box = sheet(420)
  panel(box.x, box.y, box.w, box.h)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `48px ${FONT}`
  ctx.fillText("Whatajong", box.x + box.w / 2, box.y + box.h * 0.16, box.w - 32)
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
  const stage = steps[helpStep] ?? "tiles"
  const box = frameBox()
  panel(box.x, box.y, box.w, box.h)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `32px ${FONT}`
  ctx.fillText(copy.tutorial.stages[stage], box.x + box.w / 2, box.y + 36, box.w - 32)
  const body =
    stage === "tiles"
      ? [plain(copy.tutorial.tiles1), copy.tutorial.tiles2, copy.tutorial.tiles3, copy.tutorial.tiles4]
      : stage === "board"
        ? [plain(copy.tutorial.board1), plain(copy.tutorial.board2), copy.tutorial.board3, plain(copy.tutorial.board4), copy.tutorial.board5]
        : stage === "shop"
          ? [plain(copy.tutorial.shop1), plain(copy.tutorial.shop2), plain(copy.tutorial.shop3)]
          : [copy.tutorial.material1, copy.tutorial.material.b, copy.tutorial.material.g, copy.tutorial.material.r, copy.tutorial.material.k]
  wrapText(body.join("\n"), box.x + 20, box.y + 68, box.w - 40, 24, "20px")
  spreadButtons(
    [
      {
        label: copy.common.close,
        fill: "#4c4635",
        onTap: () => {
          view = "home"
          play("click")
        },
      },
      {
        label: copy.common.prev,
        fill: helpStep === 0 ? "#b3ad9b" : "#2c80ef",
        onTap: () => {
          helpStep = Math.max(0, helpStep - 1)
          play("click")
        },
      },
      {
        label: copy.common.next,
        fill: helpStep >= steps.length - 1 ? "#b3ad9b" : "#2c80ef",
        onTap: () => {
          helpStep = Math.min(steps.length - 1, helpStep + 1)
          play("click")
        },
      },
    ],
    { x: box.x + 16, y: box.y + box.h - 64, w: box.w - 32, h: 48 },
  )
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
  volumeRow(copy.settings.musicVolume, box.y + box.h * 0.42, globalState.musicVolume, (value) => {
    globalState.musicVolume = value
  }, row)
  const locale = resolveLocale(globalState.locale)
  const localeLabel = locale === "zh" ? "中文" : locale === "es" ? "Español" : "English"
  button(row.x, box.y + box.h * 0.56, row.w, 52, `${copy.settings.language}：${localeLabel}`, () => {
    const order = ["zh", "en", "es"] as const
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
  drawHud()
  drawBoard()
  const tutorial = boardTutorialText()
  if (tutorial) {
    drawOverlay(tutorial, () => {
      game.tutorialStep = (game.tutorialStep ?? 0) + 1
      play("click")
    })
  }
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
    run.difficulty = "easy"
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

function boardTutorialText() {
  const copy = text().tutorial
  const step = game.tutorialStep
  if (step === 1) return plain(copy.tiles1)
  if (step === 2) return `${copy.tiles2}\n${copy.tiles3}`
  if (step === 5) return plain(copy.board1)
  if (step === 6) return `${plain(copy.board2)}\n${copy.board3}`
  if (step === 7) return `${plain(copy.board4)}\n${copy.board5}`
  return ""
}

function drawHud() {
  const labels = hudLabels()
  const metrics = boardMetrics()
  if (metrics.axis === "vertical" && metrics.top && metrics.bottom) {
    drawTopBar(metrics.top, labels)
    layoutChips([labels.points, labels.coins, labels.moves], metrics.bottom, "end")
    return
  }
  if (metrics.sideBar) drawSideHud(metrics.sideBar, labels)
}

function hudLabels() {
  const copy = text()
  const round = getRoundFor(run)
  const penalty = getPenalty(game.time, round)
  const total = game.points - penalty
  return {
    round: fill(copy.common.roundN, { round: run.round }),
    points: `${copy.common.points} ${total}/${round.pointObjective}`,
    coins: `${copy.common.coins} ${game.coins}`,
    moves: `${copy.common.moves} ${countMoves()}`,
    close: copy.common.close,
    restart: copy.settings.restart,
  }
}

function leaveBoard() {
  view = "home"
  play("click")
}

function drawTopBar(
  box: Box,
  labels: { round: string; close: string; restart: string },
) {
  const btnH = Math.min(40, Math.max(28, box.h - 8))
  const y = box.y + Math.max(0, Math.min(8, box.h - btnH))
  const gap = 6
  const closeW = Math.min(72, Math.max(56, box.w * 0.2))
  const restartW = Math.min(64, Math.max(44, box.w * 0.16))
  button(box.x, y, closeW, btnH, labels.close, leaveBoard, "#4c4635")
  button(box.x + closeW + gap, y, restartW, btnH, labels.restart, retryRound, "#9c3b32")
  const used = closeW + restartW + gap * 2
  layoutChips(
    [labels.round],
    { x: box.x + used, y, w: Math.max(8, box.w - used), h: btnH },
    "start",
  )
}

function drawSideHud(
  box: Box,
  labels: { round: string; points: string; coins: string; moves: string; close: string; restart: string },
) {
  const btnH = Math.min(42, box.h * 0.1)
  const gap = 8
  button(box.x, box.y, box.w, btnH, labels.close, leaveBoard, "#4c4635")
  button(box.x, box.y + btnH + gap, box.w / 2, btnH, labels.restart, retryRound, "#9c3b32")
  const used = btnH * 2 + gap
  layoutChips(
    [labels.round, labels.points, labels.coins, labels.moves],
    { x: box.x, y: box.y + used + 8, w: box.w, h: Math.max(8, box.h - used - 8) },
    "start",
  )
}

function layoutChips(labels: string[], box: Box, anchor: "start" | "end") {
  if (box.w < 8 || box.h < 8 || labels.length === 0) return
  const gap = 6
  const fontPx = box.w < 120 ? 14 : 16
  ctx.font = `${fontPx}px ${FONT}`
  const widths = labels.map((label) =>
    Math.min(box.w, Math.max(fontPx * 2, ctx.measureText(label).width + fontPx)),
  )
  const rows: { label: string; w: number }[][] = []
  let current: { label: string; w: number }[] = []
  let used = 0
  labels.forEach((label, index) => {
    const w = widths[index]!
    const next = used + (current.length ? gap : 0) + w
    if (current.length > 0 && next > box.w + 0.5) {
      rows.push(current)
      current = [{ label, w }]
      used = w
      return
    }
    current.push({ label, w })
    used = current.length === 1 ? w : next
  })
  if (current.length > 0) rows.push(current)
  const rowH = Math.min(36, Math.max(22, (box.h - gap * (rows.length - 1)) / rows.length))
  const totalH = rows.length * rowH + gap * (rows.length - 1)
  let y = anchor === "end" ? box.y + box.h - totalH : box.y
  if (y < box.y) y = box.y
  for (const row of rows) {
    const rowW = row.reduce((sum, item) => sum + item.w, 0) + gap * (row.length - 1)
    let x = box.w < 140 ? box.x : box.x + Math.max(0, (box.w - rowW) / 2)
    for (const item of row) {
      const w = Math.min(item.w, box.x + box.w - x)
      statChip(x, y, w, rowH, item.label)
      x += w + gap
    }
    y += rowH + gap
  }
}

function statChip(x: number, y: number, w: number, h: number, label: string) {
  if (w < 4 || h < 4) return
  ctx.fillStyle = "rgba(255,250,243,0.9)"
  roundRect(ctx, x, y, w, h, 8)
  ctx.fill()
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `${Math.max(12, Math.min(16, h * 0.46))}px ${FONT}`
  ctx.fillText(label, x + w / 2, y + h / 2, Math.max(0, w - 10))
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
  const full = pack(area.w, area.h)
  const slackW = area.w - full.spanW
  const slackH = area.h - full.spanH
  let axis: BoardMetrics["axis"]
  let packed = full
  if (slackH >= 88) {
    axis = "vertical"
  } else if (slackW >= 96) {
    axis = "horizontal"
  } else {
    const vertical = pack(area.w, Math.max(1, area.h - 88))
    const horizontal = pack(Math.max(1, area.w - 96), area.h)
    if (vertical.tileW >= horizontal.tileW) {
      axis = "vertical"
      packed = vertical
    } else {
      axis = "horizontal"
      packed = horizontal
    }
  }
  const tileW = packed.tileW
  const tileH = tileW * TILE_RATIO
  const side = tileH / 10
  const pad = depth * side
  const freeW = Math.max(0, area.w - packed.spanW)
  const freeH = Math.max(0, area.h - packed.spanH)
  if (axis === "vertical") {
    const visualLeft = area.x + freeW / 2
    const visualTop = area.y + freeH / 2
    boardCache = {
      tileW,
      tileH,
      side,
      originX: visualLeft + pad,
      originY: visualTop + pad,
      axis,
      top: { x: area.x, y: area.y, w: area.w, h: freeH / 2 },
      bottom: { x: area.x, y: visualTop + packed.spanH, w: area.w, h: freeH / 2 },
    }
    return boardCache
  }
  const visualTop = area.y + freeH / 2
  boardCache = {
    tileW,
    tileH,
    side,
    originX: area.x + pad,
    originY: visualTop + pad,
    axis,
    sideBar: { x: area.x + packed.spanW, y: area.y, w: freeW, h: area.h },
  }
  return boardCache
}

function place(tile: Tile, metrics: ReturnType<typeof boardMetrics>): Placed {
  return {
    x: metrics.originX + (tile.x * metrics.tileW) / 2 - tile.z * metrics.side,
    y: metrics.originY + (tile.y * metrics.tileH) / 2 - tile.z * metrics.side,
    w: metrics.tileW,
    h: metrics.tileH,
    z: tile.z * 100 + tile.x * 2 + tile.y * 3,
  }
}

function drawBoard() {
  const metrics = boardMetrics()
  const shadows = getActiveShadows(tiles)
  const alive = tiles
    .filterBy({ deleted: false })
    .map((tile) => ({ tile, box: place(tile, metrics) }))
    .sort((a, b) => a.box.z - b.box.z)

  for (const item of alive) {
    const free = isFree(tiles, item.tile, game)
    const material = getMaterial({ tile: item.tile, tileDb: tiles, game })
    const suit = getCard(item.tile.cardId).suit
    drawTile(item.tile, item.box, {
      free,
      material,
      shadowed: shadows.has(suit),
    })
    if (free && !game.endCondition && !boardTutorialText()) {
      const depth = item.box.h / 10
      hits.push({
        x: item.box.x,
        y: item.box.y,
        w: item.box.w + depth,
        h: item.box.h + depth,
        onTap: () => {
          if (!isFree(tiles, item.tile, game)) return
          play("click")
          selectTile({ tileDb: tiles, game, tileId: item.tile.id })
        },
      })
    }
  }
}

function faceFile(tile: Tile, free: boolean) {
  if (isElement(tile.cardId)) return `tiles/${tile.cardId}${free ? 1 : 2}.webp`
  if (isTaijitu(tile.cardId)) {
    return `tiles/${tile.cardId}${isTaijituActive(tile, tiles) ? 2 : 1}.webp`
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

function drawTileBlock(
  x: number,
  y: number,
  w: number,
  h: number,
  material: ReturnType<typeof getMaterial>,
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
  ctx.globalAlpha = Math.min(1, opacity(material) * 1.7)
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
  ctx.globalAlpha = opacity(material)
  ctx.fillStyle = face
  roundRect(ctx, x, y, w, h, radius)
  ctx.fill()
  ctx.globalAlpha = 1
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
  options: { free: boolean; material: ReturnType<typeof getMaterial>; shadowed: boolean },
) {
  const locked = !options.free && !tile.selected && !tile.deleted
  const { radius } = drawTileBlock(box.x, box.y, box.w, box.h, options.material)
  const image = images.get(faceFile(tile, options.free))
  if (image?.width && !options.shadowed) {
    const padX = Math.max(1, box.w * 0.05)
    const padY = padX * TILE_RATIO
    ctx.save()
    roundRect(ctx, box.x, box.y, box.w, box.h, radius)
    ctx.clip()
    paintImage(image, box.x + padX, box.y + padY, box.w - padX * 2, box.h - padY * 2)
    ctx.restore()
  }
  if (options.shadowed || locked) {
    ctx.fillStyle = options.shadowed ? "#111" : "rgba(80,80,80,0.38)"
    traceTileSide(box.x, box.y, box.w, box.h, radius, box.h / 10)
    ctx.fill()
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

function drawGameOver() {
  const copy = text()
  const round = getRoundFor(run)
  const penalty = getPenalty(game.time, round)
  const total = game.points - penalty
  const win = game.endCondition === "empty-board" && total >= round.pointObjective
  const achievement = total / round.pointObjective
  const over = achievement > 1 ? Math.min(Math.floor((achievement - 1) * 2), 12) : 0
  const label = win
    ? nextStage() === "reward"
      ? copy.common.reward
      : nextStage() === "end"
        ? copy.common.celebrate
        : copy.common.goToShop
    : copy.gameOver.trySameRun
  const card = drawOverlay(
    [
      win ? copy.gameOver.win.victory : game.endCondition === "no-pairs" ? copy.gameOver.noPairs : copy.gameOver.notEnoughPoints,
      `${copy.common.points} +${game.points}`,
      `${fill(copy.gameOver.timePenalty, { time: game.time })} -${penalty}`,
      `${copy.gameOver.totalPoints} ${total} / ${round.pointObjective}`,
      win ? `${copy.gameOver.roundReward} +$${calculateIncome(run)}` : "",
      win && game.coins ? `${copy.gameOver.tileCoins} +$${game.coins}` : "",
      win && over ? fill(copy.gameOver.overachiever, { percent: Math.round(achievement * 100) }) + ` +$${over}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
    () => {},
    72,
  )
  const bw = Math.min(240, card.w - 32)
  button(card.x + (card.w - bw) / 2, card.y + card.h - 60, bw, 48, label, () => {
    if (win) goNext()
    else retryRound()
  }, win ? "#3b9a36" : "#9c3b32")
}

function nextStage() {
  const level = getRunLevels(run.runId).find((item) => item.level === run.round)
  if (!level) return "end" as const
  return level.rewards > 0 ? ("reward" as const) : ("shop" as const)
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
  const level = getRunLevels(run.runId).find((item) => item.level === run.round)
  rewardKey = key
  if (!level) {
    rewardItems = []
    return rewardItems
  }
  const rng = new Rand(key)
  rewardItems = shuffle(uniqueBy(level.tileItems, (item) => item.cardId), rng).slice(0, level.rewards)
  return rewardItems
}

function drawReward() {
  const copy = text()
  const picked = currentRewards()
  const level = getRunLevels(run.runId).find((item) => item.level === run.round)
  const suit = picked[0] ? getCard(picked[0].cardId).suit : "wind"
  const explanation =
    suit in copy.tileDetails.explanation
      ? copy.tileDetails.explanation[suit as keyof typeof copy.tileDetails.explanation]
      : ""
  const box = frameBox()
  panel(box.x, box.y, box.w, box.h)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `32px ${FONT}`
  ctx.fillText(copy.runReward.title, box.x + box.w / 2, box.y + 40, box.w - 32)
  const count = Math.max(picked.length, 1)
  const tileW = Math.min(72, (box.w - 32) / count - 12)
  const rowW = picked.length * (tileW + 12)
  let tileX = box.x + (box.w - rowW) / 2
  picked.forEach((item) => {
    drawLooseTile(item.cardId, tileX, box.y + 68, tileW)
    tileX += tileW + 12
  })
  const textTop = box.y + 84 + tileW * TILE_RATIO
  wrapText(plain(explanation), box.x + 20, textTop, box.w - 40, 26, "18px")
  const bw = Math.min(240, box.w - 40)
  button(box.x + (box.w - bw) / 2, box.y + box.h - 72, bw, 52, copy.common.goToShop, () => {
    batch(() => {
      for (const item of picked) buyTile({ run, item, deck, reward: true })
      run.stage = "shop"
    })
    play("reward")
  }, "#3b9a36")
  if (!level) return
}

function drawShop() {
  const copy = text()
  const shopText = shopTutorialText()
  if (shopText) {
    drawOverlay(shopText, () => {
      run.tutorialStep = Number(run.tutorialStep) + 1
      play("click")
    })
    return
  }
  const box = frameBox()
  panel(box.x, box.y, box.w, box.h)
  ctx.fillStyle = "#3a2a1a"
  ctx.textAlign = "left"
  ctx.textBaseline = "middle"
  ctx.font = `24px ${FONT}`
  ctx.fillText(`${copy.common.shop}    ${copy.common.coins} $${run.money}`, box.x + 16, box.y + 32, box.w - 32)
  const items = generateItems(run, getRunLevels(run.runId))
  const gridBox = { x: box.x + 16, y: box.y + 56, w: box.w - 32, h: box.h - 136 }
  let cols = Math.max(items.length, 1)
  while (cols > 1 && (gridBox.w - 8 * (cols - 1)) / cols < 88) cols -= 1
  const cells = grid(items.length, gridBox, 8, cols)
  items.forEach((item, index) => {
    const cell = cells[index]!
    const frozen = !!run.freeze?.active
    const disabled = frozen || item.cost > run.money || deck.size >= DECK_CAPACITY
    const tileW = Math.min(84, Math.max(1, cell.w - 8), Math.max(1, (cell.h - 52) / TILE_RATIO))
    const tileX = cell.x + (cell.w - tileW) / 2
    drawLooseTile(item.cardId, tileX, cell.y + 4, tileW)
    const btnW = Math.min(cell.w, Math.max(tileW, 64))
    button(
      cell.x + (cell.w - btnW) / 2,
      cell.y + 10 + tileW * TILE_RATIO,
      btnW,
      36,
      `$${item.cost}`,
      () => onShopItem(item),
      disabled ? "#b3ad9b" : "#9c3b32",
    )
  })
  spreadButtons(
    [
      {
        label: `刷新 $${REROLL_COST}`,
        fill: run.money < REROLL_COST ? "#b3ad9b" : "#2c80ef",
        onTap: () => rerollShop(),
      },
      {
        label: run.freeze?.active ? "已冻结" : "冻结",
        fill: "#4c4635",
        onTap: () => freezeShop(),
      },
      {
        label: fill(copy.common.roundN, { round: run.round + 1 }),
        fill: "#3b9a36",
        onTap: () => continueRun(),
      },
    ],
    { x: box.x + 16, y: box.y + box.h - 64, w: box.w - 32, h: 48 },
  )
  if (upgradeItem) drawUpgrade(upgradeItem)
}

function shopTutorialText() {
  const copy = text().tutorial
  const step = run.tutorialStep
  if (step === 1) return plain(copy.shop1)
  if (step === 2) return plain(copy.shop2)
  if (step === 3) return plain(copy.shop3)
  if (step === 4) {
    return [copy.material1, copy.material.b, copy.material.g, copy.material.r, copy.material.k].join("\n")
  }
  return ""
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

function drawLooseTile(cardId: string, x: number, y: number, width: number) {
  const height = width * TILE_RATIO
  const image = images.get(`tiles/${cardId}.webp`) ?? images.get(`tiles/${cardId}1.webp`)
  drawTileBlock(x, y, width, height, "bone")
  if (image?.width) {
    const padX = Math.max(1, width * 0.05)
    const padY = padX * TILE_RATIO
    paintImage(image, x + padX, y + padY, width - padX * 2, height - padY * 2)
  }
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

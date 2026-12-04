import { audioUrl } from "./assetUrl"

type VolumeGetter = () => number

let soundVolume: VolumeGetter = () => 1
let readMusicVolume: VolumeGetter = () => 1

const MUSIC = {
  music: { start: 0, duration: 352.052 },
  game: { start: 354, duration: 352.052 },
} as const

type Song = keyof typeof MUSIC

let currentSong: Song | undefined
let musicCtx: WechatMinigame.InnerAudioContext | undefined
let musicOn = true
let musicPlaying = false
let musicPos = 0

export function bindVolumes(sound: VolumeGetter, music: VolumeGetter) {
  soundVolume = sound
  readMusicVolume = music
  syncMusicVolume()
}

const SOUND_TRACKS = [
  "click",
  "click2",
  "ding",
  "coin",
  "coin2",
  "dragon",
  "gong",
  "gong2",
  "wind",
  "shake",
  "great",
  "grunt",
  "screech",
  "nice",
  "super",
  "awesome",
  "amazing",
  "unreal",
  "fantastic",
  "legendary",
  "alarm1",
  "alarm2",
  "alarm3",
  "phoenix",
  "mutation",
  "thunder",
  "freeze",
  "joker",
  "dice",
  "gemstone",
  "end_phoenix",
  "end_dragon",
  "tiles",
  "reward",
  "won",
  "lost",
  "frog",
  "lotus",
  "sparrow",
] as const

type AudioBuffer = { duration: number }
type GainNode = { gain: { value: number }; connect: (node: unknown) => void }
type BufferSource = {
  buffer: AudioBuffer | null
  connect: (node: unknown) => void
  start: (when?: number) => void
}
type WebAudio = {
  state?: string
  destination: unknown
  resume?: () => void
  decodeAudioData: (
    data: ArrayBuffer,
    ok: (buffer: AudioBuffer) => void,
    fail?: () => void,
  ) => void
  createBufferSource: () => BufferSource
  createGain: () => GainNode
}

let webAudio: WebAudio | undefined
let audioReady = false
const buffers = new Map<string, AudioBuffer>()
const inners = new Map<string, WechatMinigame.InnerAudioContext>()

function audioContext() {
  if (webAudio) return webAudio
  const factory = (wx as Wx & { createWebAudioContext?: () => WebAudio }).createWebAudioContext
  if (!factory) return undefined
  webAudio = factory()
  return webAudio
}

export function preloadSounds() {
  if (typeof wx === "undefined" || audioReady) return
  audioReady = true
  const ctx = audioContext()
  if (!ctx) return
  const fs = wx.getFileSystemManager() as {
    readFile: (options: {
      filePath: string
      success: (res: { data: ArrayBuffer }) => void
      fail?: () => void
    }) => void
  }
  const queue = [...SOUND_TRACKS]
  const pump = () => {
    const track = queue.shift()
    if (!track) return
    const next = () => setTimeout(pump, 80)
    fs.readFile({
      filePath: audioUrl("sounds/" + track + ".mp3"),
      success(res) {
        ctx.decodeAudioData(
          res.data,
          (buffer) => {
            buffers.set(track, buffer)
            next()
          },
          next,
        )
      },
      fail: next,
    })
  }
  pump()
}

export function play(track: string) {
  if (typeof wx === "undefined" || !audioReady) return
  const volume = soundVolume()
  if (volume <= 0) return

  const ctx = audioContext()
  const buffer = buffers.get(track)
  if (ctx && buffer) {
    if (ctx.state === "suspended") ctx.resume?.()
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = buffer
    gain.gain.value = volume
    source.connect(gain)
    gain.connect(ctx.destination)
    source.start(0)
    return
  }

  let inner = inners.get(track)
  if (!inner) {
    inner = wx.createInnerAudioContext()
    inner.src = audioUrl("sounds/" + track + ".mp3")
    ;(inner as WechatMinigame.InnerAudioContext & { obeyMuteSwitch?: boolean }).obeyMuteSwitch = false
    inners.set(track, inner)
  }
  inner.volume = volume
  try {
    inner.seek(0)
  } catch {
    // 文件还没准备好时，直接 play 会从头开始。
  }
  inner.play()
}

export function musicEnabled() {
  return musicOn
}

export function setMusicEnabled(on: boolean) {
  musicOn = on
  if (!on) stopMusic()
}

function ensureMusic() {
  if (musicCtx) return musicCtx
  musicCtx = wx.createInnerAudioContext()
  musicCtx.src = audioUrl("music/sprite.mp3")
  ;(musicCtx as WechatMinigame.InnerAudioContext & { obeyMuteSwitch?: boolean }).obeyMuteSwitch = false
  musicCtx.onTimeUpdate(() => {
    if (!musicCtx || !currentSong || !musicOn || !musicPlaying) return
    const clip = MUSIC[currentSong]
    const end = clip.start + clip.duration
    if (musicCtx.currentTime >= end - 0.2) musicCtx.seek(clip.start)
  })
  return musicCtx
}

export function stopMusic() {
  if (!musicCtx) return
  musicCtx.volume = 0
  if (!musicPlaying) return
  try {
    musicPos = musicCtx.currentTime
  } catch {
    // 还没开始播放时读不到进度。
  }
  try {
    musicCtx.stop()
  } catch {
    musicCtx.pause()
  }
  musicPlaying = false
}

export function playMusic(song: Song) {
  if (typeof wx === "undefined" || !audioReady || !musicOn) return
  const ctx = ensureMusic()
  const clip = MUSIC[song]
  syncMusicVolume()
  if (currentSong === song && musicPlaying) return

  if (currentSong !== song) {
    currentSong = song
    musicPos = clip.start
  }
  const resume =
    musicPos >= clip.start && musicPos < clip.start + clip.duration - 0.3 ? musicPos : clip.start
  ctx.seek(resume)
  ctx.volume = readMusicVolume()
  ctx.play()
  musicPlaying = true
}

export function syncMusicVolume() {
  if (!musicCtx) return
  musicCtx.volume = musicOn ? readMusicVolume() : 0
}

export function musicVolume(volume: number) {
  if (!musicCtx || !musicOn) return
  musicCtx.volume = volume
}

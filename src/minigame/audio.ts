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

export function bindVolumes(sound: VolumeGetter, music: VolumeGetter) {
  soundVolume = sound
  readMusicVolume = music
  syncMusicVolume()
}

export function play(track: string) {
  if (typeof wx === "undefined") return
  const volume = soundVolume()
  if (volume <= 0) return

  const ctx = wx.createInnerAudioContext()
  ctx.src = `package-assets/sounds/${track}.mp3`
  ctx.volume = volume
  ctx.play()
  ctx.onEnded(() => {
    ctx.destroy()
  })
  ctx.onError(() => {
    ctx.destroy()
  })
}

export function playMusic(song: Song) {
  if (typeof wx === "undefined") return
  if (!musicCtx) {
    musicCtx = wx.createInnerAudioContext()
    musicCtx.src = "package-assets/music/sprite.mp3"
    musicCtx.onTimeUpdate(() => {
      if (!musicCtx || !currentSong) return
      const clip = MUSIC[currentSong]
      const end = clip.start + clip.duration
      if (musicCtx.currentTime >= end - 0.2) {
        musicCtx.seek(clip.start)
      }
    })
  }

  if (currentSong === song) {
    syncMusicVolume()
    return
  }

  currentSong = song
  const clip = MUSIC[song]
  musicCtx.seek(clip.start)
  syncMusicVolume()
  musicCtx.play()
}

export function syncMusicVolume() {
  if (!musicCtx) return
  musicCtx.volume = readMusicVolume()
}

export function musicVolume(volume: number) {
  if (!musicCtx) return
  musicCtx.volume = volume
}

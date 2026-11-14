declare const __ASSET_PACK__: Record<string, string>

declare namespace WechatMinigame {
  interface Image {
    src: string
    width: number
    height: number
    onload: (() => void) | null
    onerror: (() => void) | null
  }

  interface InnerAudioContext {
    src: string
    volume: number
    currentTime: number
    play: () => void
    seek: (position: number) => void
    destroy: () => void
    onEnded: (cb: () => void) => void
    onError: (cb: () => void) => void
    onTimeUpdate: (cb: () => void) => void
  }

  interface Touch {
    x: number
    y: number
    clientX: number
    clientY: number
  }

  interface SystemInfo {
    windowWidth: number
    windowHeight: number
    pixelRatio: number
    safeArea?: {
      top: number
      left: number
      right: number
      bottom: number
      width: number
      height: number
    }
    platform?: string
  }

  interface LoadTask {
    onProgressUpdate: (
      cb: (res: {
        progress: number
        totalBytesWritten?: number
        totalBytesExpectedToWrite?: number
      }) => void,
    ) => void
  }

  interface Canvas {
    width: number
    height: number
    getContext: (kind: "2d") => CanvasRenderingContext2D
  }
}

interface Wx {
  createCanvas: () => WechatMinigame.Canvas
  createImage: () => WechatMinigame.Image
  createInnerAudioContext: () => WechatMinigame.InnerAudioContext
  getSystemInfoSync: () => WechatMinigame.SystemInfo
  onWindowResize: (cb: () => void) => void
  onTouchStart: (
    cb: (event: { touches: WechatMinigame.Touch[] }) => void,
  ) => void
  onTouchMove: (
    cb: (event: { touches: WechatMinigame.Touch[] }) => void,
  ) => void
  onTouchEnd: (cb: () => void) => void
  loadSubpackage: (options: {
    name: string
    success: () => void
    fail: (err: { errMsg?: string }) => void
  }) => WechatMinigame.LoadTask
  getStorageSync: (key: string) => unknown
  setStorageSync: (key: string, value: string) => void
  removeStorageSync: (key: string) => void
  loadFont: (path: string) => string
  setKeepScreenOn: (options: { keepScreenOn: boolean }) => void
  showKeyboard?: (options: {
    defaultValue?: string
    maxLength?: number
    confirmType?: "done" | "next" | "search" | "go" | "send"
  }) => void
  hideKeyboard?: () => void
  onKeyboardInput?: (cb: (res: { value: string }) => void) => void
  onKeyboardConfirm?: (cb: (res: { value: string }) => void) => void
  getFileSystemManager: () => {
    readFileSync: (path: string, encoding: string) => string
  }
}

declare const wx: Wx

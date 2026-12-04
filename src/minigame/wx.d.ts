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
    pause: () => void
    stop: () => void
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
  login?: (options: {
    success: (res: { code?: string }) => void
    fail?: () => void
  }) => void
  getSetting?: (options: {
    success: (res: { authSetting?: Record<string, boolean> }) => void
    fail?: (err?: { errMsg?: string }) => void
  }) => void
  getPrivacySetting?: (options: {
    success: (res: { needAuthorization?: boolean; privacyContractName?: string }) => void
    fail?: (err?: { errMsg?: string }) => void
  }) => void
  requirePrivacyAuthorize?: (options: {
    success: () => void
    fail?: (err?: { errMsg?: string }) => void
  }) => void
  getUserInfo?: (options: {
    lang?: string
    success: (res: { userInfo?: { nickName?: string; avatarUrl?: string } }) => void
    fail?: (err?: { errMsg?: string }) => void
  }) => void
  createUserInfoButton?: (options: {
    type: "text" | "image"
    text?: string
    style: Record<string, string | number>
  }) => {
    onTap: (
      cb: (res: {
        userInfo?: { nickName?: string; avatarUrl?: string }
        errMsg?: string
      }) => void,
    ) => void
    destroy: () => void
    show?: () => void
  }
  request?: (options: {
    url: string
    method: "GET" | "POST"
    data?: unknown
    header?: Record<string, string>
    success: (res: { statusCode: number; data: unknown }) => void
    fail: (err: { errMsg?: string }) => void
  }) => void
}

declare const wx: Wx

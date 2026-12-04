export type RankEntry = {
  name: string
  round: number
  points: number
  avatar: string
  playerId: string
}

export type RankProfile = {
  nickName: string
  avatarUrl: string
}

type UserInfoButton = {
  onTap: (
    cb: (res: {
      userInfo?: { nickName?: string; avatarUrl?: string }
      errMsg?: string
    }) => void,
  ) => void
  destroy: () => void
  show?: () => void
}

const GAME_ID = "xiaochuwu"
const TOKEN_KEY = "whatajong-rank-token-v1"
const SCORE_UNIT = 1_000_000_000

/** 排行榜服务地址。真机需要改成 https，并加入小游戏 request 合法域名。 */
export const RANK_API_BASE = "http://192.168.0.103:8888"

let authButton: UserInfoButton | undefined

function rankLog(step: string, detail?: unknown) {
  if (detail === undefined) console.log("[rank] " + step)
  else console.log("[rank] " + step, detail)
}

type ApiBody<T> = {
  code: number
  message: string
  data: T
}

function request<T>(
  path: string,
  method: "GET" | "POST",
  body?: unknown,
  token?: string,
) {
  return new Promise<T>((resolve, reject) => {
    if (!wx.request) {
      reject(new Error("排行榜请求失败"))
      return
    }
    const url = RANK_API_BASE + path
    rankLog("请求服务器", { method, url, hasToken: !!token })
    wx.request({
      url,
      method,
      data: body,
      header: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      success(res) {
        const payload = res.data as ApiBody<T> | undefined
        rankLog("服务器返回", { url, status: res.statusCode, code: payload?.code, message: payload?.message })
        if (!payload || res.statusCode < 200 || res.statusCode >= 300 || payload.code !== 0) {
          reject(new Error(payload?.message || "排行榜请求失败"))
          return
        }
        resolve(payload.data)
      },
      fail(err) {
        rankLog("服务器请求失败", { url, errMsg: err?.errMsg })
        reject(new Error(err?.errMsg || "排行榜请求失败"))
      },
    })
  })
}

function readToken() {
  try {
    const value = wx.getStorageSync(TOKEN_KEY)
    return typeof value === "string" ? value : ""
  } catch {
    return ""
  }
}

function writeToken(token: string) {
  wx.setStorageSync(TOKEN_KEY, token)
}

function clearToken() {
  try {
    wx.removeStorageSync(TOKEN_KEY)
  } catch {
    wx.setStorageSync(TOKEN_KEY, "")
  }
}

export function cancelRankAuth() {
  authButton?.destroy()
  authButton = undefined
}

function wxLogin() {
  return new Promise<string>((resolve, reject) => {
    if (!wx.login) {
      reject(new Error("微信登录失败"))
      return
    }
    wx.login({
      success(res) {
        if (res.code) resolve(res.code)
        else reject(new Error("微信登录失败"))
      },
      fail() {
        reject(new Error("微信登录失败"))
      },
    })
  })
}

const PRIVACY_HINT =
  "请先在微信公众平台发布《用户隐私保护指引》。\n路径：设置 → 服务内容声明 → 用户隐私保护指引。\n声明收集「昵称、头像」，用途填排行榜展示，发布后再回来点排行榜。"

function explainAuthError(errMsg?: string) {
  if (errMsg?.includes("announce your privacy")) return PRIVACY_HINT
  return ""
}

function requirePrivacy() {
  return new Promise<void>((resolve, reject) => {
    if (!wx.requirePrivacyAuthorize) {
      rankLog("基础库没有 requirePrivacyAuthorize")
      resolve()
      return
    }
    rankLog("请求隐私授权")
    wx.requirePrivacyAuthorize({
      success() {
        rankLog("隐私授权已同意")
        resolve()
      },
      fail(err) {
        rankLog("隐私授权失败", err)
        reject(new Error(explainAuthError(err?.errMsg) || "需要同意隐私保护指引后才能上榜"))
      },
    })
  })
}

function profileFrom(user?: { nickName?: string; avatarUrl?: string }): RankProfile | undefined {
  const nickName = user?.nickName?.trim() ?? ""
  if (!nickName) return undefined
  return { nickName, avatarUrl: user?.avatarUrl?.trim() ?? "" }
}

function requestUserProfile(authLabel: string) {
  return requirePrivacy().then(() => requestUserProfileAfterPrivacy(authLabel))
}

function requestUserProfileAfterPrivacy(authLabel: string) {
  rankLog("开始获取头像和昵称")
  cancelRankAuth()
  return new Promise<RankProfile>((resolve, reject) => {
    let settled = false
    const finish = (profile: RankProfile | undefined, reason: string) => {
      if (settled) return
      settled = true
      cancelRankAuth()
      if (!profile) {
        rankLog("没有拿到头像昵称", reason)
        reject(new Error(explainAuthError(reason) || reason || "需要头像和昵称才能上榜"))
        return
      }
      rankLog("已拿到头像昵称", { nickName: profile.nickName, avatarUrl: profile.avatarUrl })
      resolve(profile)
    }
    const askButton = () => {
      if (authButton || settled) return
      if (!wx.createUserInfoButton) {
        rankLog("基础库没有 createUserInfoButton，不会弹出授权按钮")
        finish(undefined, "createUserInfoButton 不存在")
        return
      }
      const info = wx.getSystemInfoSync()
      const width = Math.min(280, Math.max(180, info.windowWidth - 48))
      const left = (info.windowWidth - width) / 2
      const top = info.windowHeight * 0.46
      rankLog("创建授权按钮", { left, top, width, windowWidth: info.windowWidth, windowHeight: info.windowHeight })
      authButton = wx.createUserInfoButton({
        type: "text",
        text: authLabel,
        style: {
          left,
          top,
          width,
          height: 48,
          lineHeight: 48,
          backgroundColor: "#8a5a2c",
          color: "#fffaf3",
          textAlign: "center",
          fontSize: 18,
          borderRadius: 10,
        },
      })
      authButton.show?.()
      authButton.onTap((res) => {
        rankLog("点击了授权按钮", { errMsg: res.errMsg, userInfo: res.userInfo })
        const hint = explainAuthError(res.errMsg)
        finish(hint ? undefined : profileFrom(res.userInfo), hint || res.errMsg || "授权按钮没有返回昵称")
      })
    }
    askButton()
    if (!wx.getSetting) {
      rankLog("没有 getSetting，只显示授权按钮")
      return
    }
    wx.getSetting({
      success(res) {
        const allowed = !!res.authSetting?.["scope.userInfo"]
        rankLog("getSetting", { scopeUserInfo: allowed, authSetting: res.authSetting })
        if (!allowed || !wx.getUserInfo) return
        wx.getUserInfo({
          lang: "zh_CN",
          success(info) {
            rankLog("getUserInfo 直接返回，这次不会再弹授权框", info.userInfo)
            const profile = profileFrom(info.userInfo)
            if (profile) finish(profile, "")
          },
          fail(err) {
            rankLog("getUserInfo 失败", err)
            const hint = explainAuthError(err?.errMsg)
            if (hint) finish(undefined, hint)
          },
        })
      },
      fail(err) {
        rankLog("getSetting 失败，等待点击授权按钮", err)
      },
    })
  })
}

function encodeScore(round: number, points: number) {
  const cleared = Math.max(0, Math.floor(round))
  const score = Math.max(0, Math.min(SCORE_UNIT - 1, Math.floor(points)))
  return cleared * SCORE_UNIT + score
}

async function login(profile: RankProfile) {
  rankLog("wx.login")
  const code = await wxLogin()
  rankLog("wx.login 成功", { codeLength: code.length })
  const session = await request<{ token: string; playerId: string }>(
    "/api/v1/session",
    "POST",
    { code, nickname: profile.nickName, avatarUrl: profile.avatarUrl },
  )
  writeToken(session.token)
  return session
}

async function submitScore(token: string, profile: RankProfile, round: number, points: number) {
  await request(
    "/api/v1/scores",
    "POST",
    {
      gameId: GAME_ID,
      score: encodeScore(round, points),
      board: "all",
      nickname: profile.nickName,
      extras: {
        round: String(Math.max(0, Math.floor(round))),
        points: String(Math.max(0, Math.floor(points))),
        avatar: profile.avatarUrl,
      },
    },
    token,
  )
}

function readEntries(items: Array<{
  playerId?: string
  nickname?: string
  score?: number
  extras?: { round?: string; points?: string; avatar?: string }
}>) {
  return items.map((item) => {
    const round = Number(item.extras?.round)
    const points = Number(item.extras?.points)
    const score = item.score ?? 0
    return {
      playerId: item.playerId ?? "",
      name: item.nickname || "玩家",
      round: Number.isFinite(round) && item.extras?.round ? round : Math.floor(score / SCORE_UNIT),
      points: Number.isFinite(points) && item.extras?.points ? points : score % SCORE_UNIT,
      avatar: item.extras?.avatar ?? "",
    }
  })
}

export async function fetchBoard(token: string) {
  const data = await request<{
    items?: Array<{
      playerId?: string
      nickname?: string
      score?: number
      extras?: { round?: string; points?: string; avatar?: string }
    }>
  }>(`/api/v1/leaderboard?gameId=${GAME_ID}&board=all&limit=20`, "GET", undefined, token)
  return readEntries(data.items ?? [])
}

export async function authorizeAndPublish(
  standing: { round: number; points: number },
  authLabel: string,
  onStatus?: (message: string) => void,
) {
  rankLog("打开排行榜", standing)
  onStatus?.("请点击中间的「授权头像和昵称」")
  const profile = await requestUserProfile(authLabel)
  onStatus?.("正在登录并上报成绩…")
  const session = await login(profile)
  rankLog("登录完成，开始上报成绩", { playerId: session.playerId, round: standing.round, points: standing.points })
  await submitScore(session.token, profile, standing.round, standing.points)
  rankLog("成绩已上报，开始拉取排行榜")
  const entries = await fetchBoard(session.token)
  rankLog("排行榜返回", { count: entries.length })
  return {
    playerId: session.playerId,
    name: profile.nickName,
    avatar: profile.avatarUrl,
    entries,
  }
}

export async function syncStanding(standing: { round: number; points: number }) {
  const token = readToken()
  if (!token) return
  try {
    await submitScore(token, { nickName: "", avatarUrl: "" }, standing.round, standing.points)
  } catch {
    clearToken()
  }
}

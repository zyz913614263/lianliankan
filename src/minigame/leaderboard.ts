export type RankEntry = {
  name: string
  round: number
  points: number
}

type Board = {
  name: string
  entries: RankEntry[]
}

const KEY = "whatajong-leaderboard-v1"
const MAX_ROWS = 20

function emptyBoard(): Board {
  return { name: "", entries: [] }
}

function readRaw() {
  try {
    const value = wx.getStorageSync(KEY)
    return typeof value === "string" ? value : ""
  } catch {
    return ""
  }
}

export function loadBoard(): Board {
  const raw = readRaw()
  if (!raw) return emptyBoard()
  try {
    const parsed = JSON.parse(raw) as Partial<Board>
    const name = typeof parsed.name === "string" ? parsed.name : ""
    const entries = Array.isArray(parsed.entries)
      ? parsed.entries.filter(
          (entry): entry is RankEntry =>
            !!entry &&
            typeof entry.name === "string" &&
            typeof entry.round === "number" &&
            typeof entry.points === "number",
        )
      : []
    return { name, entries }
  } catch {
    return emptyBoard()
  }
}

function saveBoard(board: Board) {
  wx.setStorageSync(KEY, JSON.stringify(board))
}

function better(next: RankEntry, current: RankEntry) {
  if (next.round !== current.round) return next.round > current.round
  return next.points > current.points
}

export function publishScore(name: string, round: number, points: number) {
  const trimmed = name.trim()
  if (!trimmed) return loadBoard()
  const board = loadBoard()
  board.name = trimmed
  const next = { name: trimmed, round: Math.max(0, round), points: Math.max(0, points) }
  const index = board.entries.findIndex((entry) => entry.name === trimmed)
  if (index < 0) board.entries.push(next)
  else if (better(next, board.entries[index]!)) board.entries[index] = next
  board.entries.sort((a, b) => b.round - a.round || b.points - a.points || a.name.localeCompare(b.name))
  board.entries = board.entries.slice(0, MAX_ROWS)
  saveBoard(board)
  return board
}

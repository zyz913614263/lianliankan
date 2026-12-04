import { musicVolume } from "@/components/audio"
import { resolveLocale } from "@/i18n/locale"
import {
  type ParentProps,
  createContext,
  createEffect,
  useContext,
} from "solid-js"
import { createPersistantMutable } from "./persistantMutable"

type GlobalState = {
  soundVolume: number
  musicVolume: number
  locale: string
  difficulty: "easy" | "medium" | "hard" | "impossible"
  backgroundShade?: number
  musicEnabled?: boolean
}

const NAMESPACE = "global-state-v4"
const MUSIC_VOLUME_DEFAULT = 0.2
const MUSIC_VOLUME_KEY = "music-volume-default-v1"

export function createGlobalState() {
  const state = createPersistantMutable<GlobalState>({
    namespace: NAMESPACE,
    init: () => ({
      soundVolume: 1,
      musicVolume: MUSIC_VOLUME_DEFAULT,
      difficulty: "easy",
      locale: resolveLocale(navigator.language),
    }),
  })
  try {
    if (!localStorage.getItem(MUSIC_VOLUME_KEY)) {
      if (state.musicVolume === 1) state.musicVolume = MUSIC_VOLUME_DEFAULT
      localStorage.setItem(MUSIC_VOLUME_KEY, "1")
    }
  } catch {
    if (state.musicVolume === 1) state.musicVolume = MUSIC_VOLUME_DEFAULT
  }
  return state
}

const GlobalStateContext = createContext<GlobalState | undefined>()

export function GlobalStateProvider(
  props: { globalState: GlobalState } & ParentProps,
) {
  createEffect(() => {
    musicVolume(props.globalState.musicVolume)
    Howler.volume(props.globalState.soundVolume * 0.3)
    document.documentElement.lang = resolveLocale(props.globalState.locale)
  })

  return (
    <GlobalStateContext.Provider value={props.globalState}>
      {props.children}
    </GlobalStateContext.Provider>
  )
}

export function useGlobalState() {
  const context = useContext(GlobalStateContext)
  if (!context) throw new Error("can't find GlobalStateContext")

  return context
}

import {
  HiOutlineSparkles,
  HiOutlineMegaphone,
  HiOutlineBanknotes,
  HiOutlineHandRaised,
  HiOutlineHeart,
  HiOutlineArrowPath,
  HiOutlineUserPlus,
  HiOutlineRocketLaunch,
  HiOutlineCurrencyRupee,
} from 'react-icons/hi2'
import {
  PiMicrophoneStageDuotone,
  PiFilmSlateDuotone,
  PiPaintBrushBroadDuotone,
  PiMusicNotesDuotone,
  PiPersonSimpleRunDuotone,
  PiCameraDuotone,
} from 'react-icons/pi'

/**
 * JSON can't hold component references, so data files store an icon *key*
 * (e.g. "film-slate") and this registry resolves it to a real component.
 * A future API can keep returning the same string keys with zero changes
 * on this side — only add new entries here as new icons are introduced.
 */
const registry = {
  sparkles: HiOutlineSparkles,
  megaphone: HiOutlineMegaphone,
  banknotes: HiOutlineBanknotes,
  'hand-raised': HiOutlineHandRaised,
  heart: HiOutlineHeart,
  'arrow-path': HiOutlineArrowPath,
  'user-plus': HiOutlineUserPlus,
  'rocket-launch': HiOutlineRocketLaunch,
  'currency-rupee': HiOutlineCurrencyRupee,
  'film-slate': PiFilmSlateDuotone,
  'music-notes': PiMusicNotesDuotone,
  'person-simple-run': PiPersonSimpleRunDuotone,
  'microphone-stage': PiMicrophoneStageDuotone,
  camera: PiCameraDuotone,
  'paint-brush-broad': PiPaintBrushBroadDuotone,
}

export function getIcon(key) {
  return registry[key] || HiOutlineSparkles
}

import { useMemo } from 'react'

export type DeviceTier = 'low' | 'high'

/** Rough guess so heavy effects (particle counts) can be reduced on weak phones. */
export function detectDeviceTier(): DeviceTier {
  if (typeof navigator === 'undefined') return 'high'
  const nav = navigator as Navigator & { deviceMemory?: number }
  const cores = nav.hardwareConcurrency ?? 8
  const mem = nav.deviceMemory ?? 8
  return cores <= 4 || mem <= 3 ? 'low' : 'high'
}

export function useDeviceTier(): DeviceTier {
  return useMemo(detectDeviceTier, [])
}

import { useEffect } from 'react'
import { AudioProvider } from '../components/audio/AudioProvider'
import { AudioDock } from '../components/audio/AudioDock'
import { SceneProvider } from './SceneProvider'
import { useDeviceTier } from '../hooks/useDeviceTier'
import { birthday } from '../config/birthday'

export default function App() {
  const tier = useDeviceTier()
  useEffect(() => {
    document.documentElement.dataset.perf = tier
    document.title = birthday.siteTitle
  }, [tier])
  return (
    <AudioProvider>
      <SceneProvider />
      <AudioDock />
    </AudioProvider>
  )
}

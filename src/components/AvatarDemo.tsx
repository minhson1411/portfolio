import { useEffect, useRef, useState } from 'react'
import voice from '../assets/audio/avatar-voice.wav'
import { avatarScript } from '../content/systems'
import { viewState } from '../lib/viewState'
import styles from './AvatarDemo.module.css'

/** Plays the avatar's recording; the 3D head opens its mouth to the sound. */
export function AvatarDemo() {
  const root = useRef<HTMLDivElement>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const context = useRef<AudioContext | null>(null)
  const readMouth = useRef<(() => number) | null>(null)
  const [talking, setTalking] = useState(false)
  const [failed, setFailed] = useState(false)

  const stop = () => {
    const el = audio.current
    if (el) {
      el.pause()
      el.currentTime = 0
    }
    viewState.readMouth = null
    setTalking(false)
  }

  // Fetch the recording once the avatar is on screen; go quiet when it leaves.
  useEffect(() => {
    const el = audio.current
    if (!root.current || !el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.preload = 'auto'
      else if (!el.paused) stop()
    })
    io.observe(root.current)
    return () => {
      io.disconnect()
      el.pause()
      viewState.readMouth = null
      // A media element can only be wired up once, so forget it with its context.
      void context.current?.close()
      context.current = null
      readMouth.current = null
    }
  }, [])

  const play = async () => {
    const el = audio.current
    if (!el) return
    setFailed(false)
    setTalking(true)
    try {
      // Browsers only allow sound to start from a click, so this waits until now.
      if (!context.current) {
        const ctx = new AudioContext()
        const analyser = ctx.createAnalyser()
        analyser.fftSize = 1024
        ctx.createMediaElementSource(el).connect(analyser).connect(ctx.destination)
        const samples = new Uint8Array(analyser.fftSize)
        context.current = ctx
        readMouth.current = () => {
          analyser.getByteTimeDomainData(samples)
          let sum = 0
          for (const s of samples) sum += ((s - 128) / 128) ** 2
          // Loudness, with the noise floor removed: 0 in a pause, 1 on a stressed vowel.
          return Math.min(1, Math.max(0, Math.sqrt(sum / samples.length) - 0.015) * 5)
        }
      }
      await context.current.resume()
      await el.play()
      viewState.readMouth = readMouth.current
    } catch (error) {
      // Pressing stop before the sound begins also lands here, and is not a fault.
      const interrupted = error instanceof DOMException && error.name === 'AbortError'
      stop()
      setFailed(!interrupted)
    }
  }

  return (
    <div ref={root} className={styles.demo}>
      <p className={styles.script}>“{avatarScript}”</p>
      <audio ref={audio} src={voice} preload="none" onEnded={stop} />
      <button type="button" className="btn btn-solid" onClick={talking ? stop : play}>
        {talking ? 'Stop the avatar' : 'Hear the avatar'}
      </button>
      {failed && <p role="alert">The recording didn’t load. Check your connection and try again.</p>}
    </div>
  )
}

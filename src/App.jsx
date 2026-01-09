import React, { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [ballPosition, setBallPosition] = useState(0)
  const [direction, setDirection] = useState(1)
  const [speed, setSpeed] = useState(2)
  const [isPlaying, setIsPlaying] = useState(false)
  const animationRef = useRef()
  const audioContextRef = useRef()

  // Initialize audio context
  useEffect(() => {
    try {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
    } catch (e) {
      console.log('Web Audio API not supported:', e)
    }
  }, [])

  // Function to play ping sound
  const playPingSound = () => {
    if (!audioContextRef.current) return

    try {
      const oscillator = audioContextRef.current.createOscillator()
      const gainNode = audioContextRef.current.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContextRef.current.destination)

      // Configure the ping sound
      oscillator.frequency.setValueAtTime(800, audioContextRef.current.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(400, audioContextRef.current.currentTime + 0.1)

      gainNode.gain.setValueAtTime(0.3, audioContextRef.current.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + 0.1)

      oscillator.start(audioContextRef.current.currentTime)
      oscillator.stop(audioContextRef.current.currentTime + 0.1)
    } catch (e) {
      console.log('Error playing sound:', e)
    }
  }

  useEffect(() => {
    if (isPlaying) {
      const animate = () => {
        setBallPosition(prevPosition => {
          const screenWidth = window.innerWidth - 50 // Ball width
          let newPosition = prevPosition + (direction * speed)

          // Check for collision with boundaries
          if (newPosition <= 0) {
            newPosition = 0
            setDirection(1) // Change direction to move right
            playPingSound() // Play ping sound
          } else if (newPosition >= screenWidth) {
            newPosition = screenWidth
            setDirection(-1) // Change direction to move left
            playPingSound() // Play ping sound
          }

          return newPosition
        })

        animationRef.current = requestAnimationFrame(animate)
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying, direction, speed])

  const togglePlayPause = () => {
    // Resume audio context if it's suspended (required for browser autoplay policies)
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume()
    }
    setIsPlaying(!isPlaying)
  }

  const handleSpeedChange = (e) => {
    setSpeed(Number(e.target.value))
  }

  return (
    <div className="app">
      <div className="ball" style={{ left: `${ballPosition}px` }}></div>

      <div className="controls">
        <button onClick={togglePlayPause} className="play-pause-btn">
          {isPlaying ? 'Pause' : 'Start'}
        </button>

        <div className="speed-control">
          <label htmlFor="speed">Speed: {speed}</label>
          <input
            id="speed"
            type="range"
            min="1"
            max="50"
            value={speed}
            onChange={handleSpeedChange}
          />
        </div>
      </div>
    </div>
  )
}

export default App
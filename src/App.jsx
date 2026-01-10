import React, { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [ballPosition, setBallPosition] = useState(0)
  const [direction, setDirection] = useState(1)
  const [speed, setSpeed] = useState(2)
  const [isPlaying, setIsPlaying] = useState(false)
  const [timerDuration, setTimerDuration] = useState(5) // Duration in minutes (1-15)
  const [timeRemaining, setTimeRemaining] = useState(null) // Remaining time in seconds
  const [showHelpPane, setShowHelpPane] = useState(false)
  const animationRef = useRef()
  const audioContextRef = useRef()
  const timerIntervalRef = useRef()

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
          let newPosition = prevPosition + (direction * speed *2.5)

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

  // Timer countdown effect
  useEffect(() => {
    if (isPlaying && timeRemaining !== null) {
      timerIntervalRef.current = setInterval(() => {
        setTimeRemaining(prevTime => {
          if (prevTime <= 1) {
            // Timer finished
            setIsPlaying(false)
            playPingSound()
            return 0
          }
          return prevTime - 1
        })
      }, 1000)
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current)
      }
    }
  }, [isPlaying, timeRemaining])

  const togglePlayPause = () => {
    // Resume audio context if it's suspended (required for browser autoplay policies)
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume()
    }

    if (!isPlaying && timeRemaining === null) {
      // Starting fresh - set timer
      setTimeRemaining(timerDuration * 60)
    }

    setIsPlaying(!isPlaying)
  }

  const handleTimerDurationChange = (e) => {
    setTimerDuration(Number(e.target.value))
  }

  const resetTimer = () => {
    setIsPlaying(false)
    setTimeRemaining(null)
    setBallPosition(0)
    setDirection(1)
  }

  const formatTime = (seconds) => {
    if (seconds === null) return `${timerDuration}:00`
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleSpeedChange = (e) => {
    setSpeed(Number(e.target.value))
  }

  return (
    <div className="app">
      <div className="ball" style={{ left: `${ballPosition}px` }}></div>

      <button
        className="help-button"
        onClick={() => setShowHelpPane(!showHelpPane)}
        aria-label="How it works"
      >
        ?
      </button>

      <div className={`help-pane ${showHelpPane ? 'open' : ''}`}>
        <div className="help-pane-header">
          <h2>How It Works</h2>
          <button
            className="close-button"
            onClick={() => setShowHelpPane(false)}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="help-pane-content">
          <section>
            <h3>What is EMDR?</h3>
            <p>
              Eye Movement Desensitization and Reprocessing (EMDR) is a psychotherapy
              technique developed by Francine Shapiro in 1987. It's designed to help
              process and heal from traumatic memories and emotional distress.
            </p>
            <p>
              EMDR uses bilateral stimulation (like eye movements) to help the brain
              reprocess traumatic memories. The theory suggests that moving your eyes
              back and forth while recalling distressing events helps your brain process
              these memories more effectively, similar to what happens during REM sleep.
            </p>
          </section>

          <section>
            <h3>The Science Behind It</h3>
            <p>
              Research shows EMDR can be effective for PTSD and other trauma-related
              conditions. The bilateral eye movements are thought to:
            </p>
            <ul>
              <li>Reduce the vividness and emotional intensity of traumatic memories</li>
              <li>Help integrate traumatic experiences into adaptive memory networks</li>
              <li>Facilitate information processing in the brain</li>
              <li>Activate both hemispheres of the brain simultaneously</li>
            </ul>
            <p>
              EMDR is recognized by major health organizations including the WHO,
              American Psychiatric Association, and Department of Veterans Affairs
              as an effective treatment for trauma.
            </p>
          </section>

          <section>
            <h3>How to Use This Tool</h3>
            <ol>
              <li><strong>Set Timer:</strong> Choose your session duration (1-15 minutes) using the timer slider</li>
              <li><strong>Adjust Speed:</strong> Set the ball movement speed (1-20) that feels comfortable for your eyes</li>
              <li><strong>Start Session:</strong> Click "Start" to begin. Follow the black ball with your eyes as it moves left and right</li>
              <li><strong>Focus:</strong> While following the ball, bring to mind the issue or memory you want to process</li>
              <li><strong>Pause/Resume:</strong> Take breaks as needed by clicking "Pause"</li>
              <li><strong>Reset:</strong> Click "Reset" to start a new session</li>
            </ol>
            <p className="disclaimer">
              <strong>Note:</strong> This tool is designed for use alongside professional
              therapy. It should not replace professional mental health treatment.
              Always work with a trained EMDR therapist for processing traumatic memories.
            </p>
          </section>

          <section>
            <h3>Feedback & Support</h3>
            <p>
              We welcome your feedback, suggestions, and questions about this tool.
              Whether you've found a bug, have ideas for improvement, or want to share
              your experience, please don't hesitate to reach out.
            </p>
            <p>
              <strong>Contact:</strong>{' '}
              <a href="mailto:niloygupta@gmail.com" className="feedback-email">
                niloygupta@gmail.com
              </a>
            </p>
          </section>

        </div>
      </div>

      <div className="timer-display">
        {formatTime(timeRemaining)}
      </div>

      <div className="controls">
        <div className="timer-control">
          <label htmlFor="timer">Timer (minutes): {timerDuration}</label>
          <input
            id="timer"
            type="range"
            min="1"
            max="15"
            value={timerDuration}
            onChange={handleTimerDurationChange}
            disabled={timeRemaining !== null}
          />
        </div>

        <div className="button-group">
          <button onClick={togglePlayPause} className="play-pause-btn">
            {isPlaying ? 'Pause' : 'Start'}
          </button>
          <button onClick={resetTimer} className="reset-btn">
            Reset
          </button>
        </div>

        <div className="speed-control">
          <label htmlFor="speed">Speed: {speed}</label>
          <input
            id="speed"
            type="range"
            min="1"
            max="20"
            value={speed}
            onChange={handleSpeedChange}
          />
        </div>
      </div>
    </div>
  )
}

export default App
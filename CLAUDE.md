# EMDR Therapy App

## Overview
A simple Eye Movement Desensitization and Reprocessing (EMDR) therapy application built with React and Vite. The app features a black ball that oscillates horizontally across the screen with ping sound effects when it reaches the screen edges. Includes session timer functionality and educational content about EMDR therapy.

## Features
- **Ball Animation** - Black circle/ball that moves smoothly from left to right and back
- **Visual Design** - Clean white background for optimal focus
- **Audio Feedback** - Ping sound effect when ball reaches screen edges (generated using Web Audio API)
- **Speed Control** - Adjustable ball speed (1-20) for personalized comfort
- **Session Timer** - Set session duration from 1-15 minutes with countdown display
- **Auto-Stop** - Session automatically stops when timer reaches zero
- **Session Controls** - Start, Pause, and Reset buttons for full session management
- **Help Pane** - Interactive side panel with EMDR information and usage instructions
- **Educational Content** - Learn about EMDR therapy and the science behind it
- **Cross-Platform** - Compatible with desktop and mobile browsers
- **Custom Favicon** - Branded favicon for browser tab identification

## Technology Stack
- **React** - UI framework
- **Vite** - Build tool and dev server
- **Web Audio API** - For generating ping sound effects
- **CSS3** - Styling and animations

## Project Structure
```
emdr/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Component styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── favicon.jpg          # Custom favicon
├── netlify.toml         # Netlify deployment configuration
├── vite.config.js       # Vite configuration
├── package.json         # Dependencies and scripts
├── README.md            # User-facing documentation
└── CLAUDE.md           # This file (development documentation)
```

## Development Commands
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Key Implementation Details

### Sound Generation
- Uses Web Audio API instead of audio files
- Creates synthetic ping sound with frequency sweep (800Hz → 400Hz)
- Automatically handles browser autoplay policies
- Plays on collision with screen boundaries and timer completion

### Animation
- Uses `requestAnimationFrame` for smooth 60fps animation
- Ball position updates based on speed and direction (multiplier: 2.5)
- Collision detection at screen boundaries triggers direction change and sound
- Continuous animation during active sessions

### Timer System
- Configurable session duration (1-15 minutes)
- Real-time countdown display in MM:SS format
- Interval-based countdown using `setInterval`
- Auto-stop functionality when timer reaches zero
- Timer controls disabled during active sessions
- Reset functionality to clear timer and ball position

### Help Pane
- Slide-in side panel covering 1/3 of screen width
- Educational content about EMDR therapy and science
- Step-by-step usage instructions
- Professional disclaimer about therapeutic use
- Smooth CSS transitions for open/close animations
- Full-width display on mobile devices

### Responsive Design
- Works on both desktop and mobile browsers
- Ball movement adapts to screen width dynamically
- Touch-friendly controls and buttons
- Adaptive help pane (1/3 width on desktop, full-width on mobile)
- Optimized typography and spacing for different screen sizes

## Usage Guide

### Starting a Session
1. **Set Timer** - Use the timer slider to select your desired session duration (1-15 minutes)
2. **Adjust Speed** - Set the ball movement speed (1-20) that feels comfortable for your eyes
3. **Click Start** - Begin your EMDR session
4. **Follow the Ball** - Track the black ball with your eyes as it moves horizontally
5. **Focus** - While following the ball, bring to mind the issue or memory you want to process

### During a Session
- **Pause** - Click "Pause" to temporarily stop the session
- **Resume** - Click "Start" again to continue from where you paused
- **Reset** - Click "Reset" to stop and clear the timer, returning to initial state

### Learning More
- Click the **?** button in the top-right corner to open the help pane
- Read about EMDR therapy, the science behind it, and detailed usage instructions
- Click the **×** button or the **?** button again to close the help pane

### Important Note
This tool is designed for use alongside professional therapy and should not replace professional mental health treatment. Always work with a trained EMDR therapist for processing traumatic memories.

## Hosting Options

### Netlify (Recommended)
The project includes `netlify.toml` with optimized configuration:
- **SPA Redirect**: All routes redirect to index.html (status 200)
- **Security Headers**: X-Frame-Options, X-Content-Type-Options, X-XSS-Protection, Referrer-Policy
- **Asset Caching**: 1-year cache for immutable assets, 1-week for favicon
- **Build Settings**: Automatic build from `dist` folder

Deploy via:
1. Git-based deployment (recommended) - connects to repository
2. Manual deployment - drag `dist` folder to netlify.com/drop

### Other Platforms
1. **Vercel** - Run `vercel --prod`
2. **GitHub Pages** - Use gh-pages package
3. **Any web server** - Upload `dist` folder contents

## Browser Compatibility
- Modern browsers with Web Audio API support
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)
- Requires JavaScript enabled

## Development Notes
- Pure React implementation with hooks (useState, useEffect, useRef)
- No external dependencies for audio or animations
- State management: Multiple useState hooks for ball position, timer, speed, and UI state
- Three useEffect hooks: audio context initialization, animation loop, timer countdown
- Custom favicon support with JPEG format
- Accessible design with ARIA labels on buttons
- Mobile-responsive with CSS media queries
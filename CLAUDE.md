# EMDR Therapy App

## Overview
A simple Eye Movement Desensitization and Reprocessing (EMDR) therapy application built with React and Vite. The app features a black ball that oscillates horizontally across the screen with ping sound effects when it reaches the screen edges.

## Features
- Black circle/ball that moves smoothly from left to right and back
- White background
- Ping sound effect when ball reaches screen corners (generated using Web Audio API)
- Adjustable speed control (1-50)
- Start/Pause functionality
- Cross-platform compatibility (desktop and mobile browsers)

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
├── vite.config.js       # Vite configuration
├── package.json         # Dependencies and scripts
└── CLAUDE.md           # This file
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

### Animation
- Uses `requestAnimationFrame` for smooth 60fps animation
- Ball position updates based on speed and direction
- Collision detection at screen boundaries triggers direction change and sound

### Responsive Design
- Works on both desktop and mobile browsers
- Ball movement adapts to screen width dynamically
- Touch-friendly controls

## Hosting Options
1. **Netlify** - Drag `dist` folder to netlify.com/drop
2. **Vercel** - Run `vercel --prod`
3. **GitHub Pages** - Use gh-pages package
4. **Any web server** - Upload `dist` folder contents

## Browser Compatibility
- Modern browsers with Web Audio API support
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development Notes
- Built bundle size: ~46KB gzipped
- No external dependencies for audio
- Pure React implementation with hooks
- No complex state management needed for this simple use case
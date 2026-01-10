# EMDR Therapy App

A simple, web-based Eye Movement Desensitization and Reprocessing (EMDR) therapy application built with React and Vite. This tool helps facilitate EMDR sessions with customizable speed, session timers, and educational content about the therapy technique.

🌐 **Live:** [https://ptsdemdrtherapy.com/](https://ptsdemdrtherapy.com/)

## Features

### Core Functionality
- **Bilateral Stimulation** - Smooth horizontal ball movement for eye tracking
- **Adjustable Speed** - Control ball speed (1-20) for personalized comfort
- **Session Timer** - Set sessions from 1-15 minutes with real-time countdown
- **Audio Feedback** - Ping sounds at screen edges and session completion
- **Session Controls** - Start, Pause, and Reset buttons

### Educational Resources
- **Interactive Help Pane** - Learn about EMDR therapy and its scientific basis
- **Usage Instructions** - Step-by-step guide for effective sessions
- **Professional Disclaimer** - Clear guidance on therapeutic use

### User Experience
- **Clean Interface** - Minimal design for optimal focus
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Custom Favicon** - Easy browser tab identification
- **Accessibility** - ARIA labels and keyboard-friendly controls

## Quick Start

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd emdr

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Building for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

The build output will be in the `dist/` folder.

## Usage

### Starting a Session

1. **Set Your Timer** - Use the timer slider to choose your session duration (1-15 minutes)
2. **Adjust Ball Speed** - Set a comfortable speed using the speed slider (1-20)
3. **Click Start** - Begin your EMDR session
4. **Follow the Ball** - Track the moving ball with your eyes
5. **Focus on Processing** - While following the ball, bring to mind the issue or memory you want to process

### Session Controls

- **Pause/Resume** - Click the button to pause and resume your session
- **Reset** - Clear the timer and return to initial state
- **Help (?)** - Click the question mark button to learn more about EMDR

### Important Note

This tool is designed for use **alongside professional therapy** and should not replace professional mental health treatment. Always work with a trained EMDR therapist when processing traumatic memories.

## Technology Stack

- **React** - UI framework with hooks for state management
- **Vite** - Fast build tool and development server
- **Web Audio API** - Synthetic sound generation (no audio files needed)
- **CSS3** - Animations and responsive design
- **JavaScript (ES6+)** - Modern JavaScript features

## How It Works

### EMDR Therapy

Eye Movement Desensitization and Reprocessing (EMDR) is a psychotherapy technique developed by Francine Shapiro in 1987. It uses bilateral stimulation (like eye movements) to help the brain reprocess traumatic memories and emotional distress.

### The Science

Research shows EMDR can be effective for PTSD and trauma-related conditions. The bilateral eye movements are thought to:

- Reduce the vividness and emotional intensity of traumatic memories
- Help integrate traumatic experiences into adaptive memory networks
- Facilitate information processing in the brain
- Activate both hemispheres of the brain simultaneously

EMDR is recognized by major health organizations including the WHO, American Psychiatric Association, and Department of Veterans Affairs as an effective treatment for trauma.

## Browser Compatibility

- ✅ Chrome (desktop and mobile)
- ✅ Firefox (desktop and mobile)
- ✅ Safari (desktop and iOS)
- ✅ Edge

Requires JavaScript enabled and Web Audio API support.

## Deployment

### Netlify

The project includes a `netlify.toml` configuration file for seamless deployment.

**Option 1: Git-based deployment (Recommended)**
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Netlify will automatically use the settings from `netlify.toml`

**Option 2: Manual deployment**
```bash
npm run build
# Drag the dist/ folder to netlify.com/drop
```

The `netlify.toml` file includes:
- Automatic SPA redirect handling
- Security headers
- Optimized caching for static assets

### Vercel
```bash
npm run build
vercel --prod
```

### GitHub Pages
```bash
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

npm run build
npm run deploy
```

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
├── CLAUDE.md           # Development documentation
└── README.md           # This file
```

## Development

### Key Implementation Details

- **Animation** - Uses `requestAnimationFrame` for smooth 60fps movement
- **Sound** - Synthetic audio generated via Web Audio API (no files)
- **Timer** - `setInterval` for countdown with auto-stop at completion
- **State Management** - React hooks (useState, useEffect, useRef)
- **Responsive** - CSS media queries for mobile adaptation

### Performance

- Pure React implementation with no external dependencies
- Lightweight bundle size
- Efficient animation using browser's animation frame
- Optimized for both desktop and mobile devices

## Contributing

Contributions are welcome! This is a therapeutic tool, so please ensure any changes:

- Maintain the simple, distraction-free interface
- Follow accessibility best practices
- Include accurate information about EMDR therapy
- Are well-tested on multiple browsers and devices

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- EMDR therapy developed by Francine Shapiro
- Built with React and Vite
- Uses Web Audio API for sound generation

## Disclaimer

This application is a supplementary tool and is not a substitute for professional mental health treatment. EMDR therapy should be conducted under the guidance of a trained and licensed mental health professional. If you are experiencing mental health issues, please seek help from a qualified therapist or counselor.

## Support

For issues, questions, or suggestions, please [open an issue](link-to-issues) on GitHub.

---

**Note:** This is an educational and therapeutic support tool. Always consult with a licensed EMDR therapist for proper treatment.

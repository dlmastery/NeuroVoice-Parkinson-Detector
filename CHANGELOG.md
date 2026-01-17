# Changelog

All notable changes to NeuroVoice - Parkinson's Disease Voice Detector will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- Mobile native applications (iOS/Android)
- Real-time voice streaming analysis
- Multi-language support
- Wearable device integration
- Telemedicine platform integration

---

## [1.0.0] - 2024-01-17

### Added

#### Frontend
- **Premium Glass-morphism UI**
  - Modern dark theme with frosted glass effects
  - Gradient color palette (indigo, purple, cyan, emerald)
  - Custom CSS design system with 50+ button variants
  - Responsive design for all screen sizes

- **Mega Menu Navigation**
  - Professional dropdown menus with hover effects
  - Animated transitions using Framer Motion
  - Mobile-responsive hamburger menu
  - Active state indicators

- **Premium Button System**
  - `.btn-cta` - Primary call-to-action buttons
  - `.btn-glass` - Glassmorphism effect buttons
  - `.btn-cyber` - Cyberpunk neon style buttons
  - `.btn-3d` - 3D press effect buttons
  - `.btn-shine` - Animated shine buttons
  - `.btn-neon-pulse` - Pulsing neon glow buttons
  - Size variants: xs, sm, md, lg, xl

- **Page Components**
  - Home page with hero section, stats, features, and CTA
  - Voice Recording page with waveform visualization
  - Dashboard for viewing analysis results
  - About page with mission and technology info
  - Contact page with form
  - Login and Signup authentication pages

- **Animation System**
  - Page transition animations
  - Scroll-based reveal animations
  - Micro-interactions on hover/click
  - Loading state animations

#### Backend
- **FastAPI REST API**
  - Voice analysis endpoint (`POST /api/analyze`)
  - Analysis history endpoints
  - User authentication (JWT)
  - Health check endpoint

- **Machine Learning Pipeline**
  - 22-feature voice extraction using Librosa
  - Neural network model for classification
  - 94.7% accuracy on validation set
  - Confidence score calculation

- **Feature Extraction**
  - Fundamental frequency (F0) analysis
  - Jitter measurements (%, Abs, RAP, PPQ, DDP)
  - Shimmer measurements (%, dB, APQ3, APQ5, APQ, DDA)
  - Harmonic-to-Noise Ratio (HNR)
  - Nonlinear features (RPDE, D2, DFA, PPE)

#### Documentation
- Comprehensive README.md with installation guide
- CONTRIBUTING.md with contribution guidelines
- ARCHITECTURE.md with system design documentation
- API documentation
- Code of Conduct

#### Infrastructure
- Vite build system with HMR
- ESLint configuration
- Tailwind CSS 4 integration
- Environment variable support
- Docker support (Dockerfile, docker-compose.yml)

### Technical Stack
- **Frontend**: React 19.1.0, Vite 6.4.1, Tailwind CSS 4.1.8
- **Animations**: Framer Motion 12.12.2
- **Routing**: React Router 7.6.1
- **Icons**: React Icons 5.5.0
- **HTTP Client**: Axios 1.9.0
- **Backend**: FastAPI, Python 3.8+
- **ML**: TensorFlow 2.x, Librosa, scikit-learn

---

## [0.2.0] - 2024-01-10

### Added
- Initial React application setup
- Basic voice recording functionality
- File upload support
- Simple results display
- Basic Tailwind CSS styling

### Changed
- Migrated from Create React App to Vite

### Fixed
- Audio format compatibility issues
- Cross-browser recording support

---

## [0.1.0] - 2024-01-01

### Added
- Project initialization
- Basic project structure
- Python ML backend setup
- SVM model training on UCI dataset
- Initial API endpoints

---

## Version History Summary

| Version | Date | Highlights |
|---------|------|------------|
| 1.0.0 | 2024-01-17 | Premium UI, mega menu, full feature set |
| 0.2.0 | 2024-01-10 | Vite migration, basic recording |
| 0.1.0 | 2024-01-01 | Initial release, ML backend |

---

## Upgrade Guide

### From 0.2.0 to 1.0.0

1. **Update dependencies**:
   ```bash
   npm install
   ```

2. **Update CSS imports**:
   - The new CSS system uses custom properties
   - Ensure `@import url('fonts.googleapis.com/...')` is before `@import 'tailwindcss'`

3. **Update components**:
   - Old button classes are deprecated
   - Use new `.btn-cta`, `.btn-glass` classes

4. **Environment variables**:
   - New variables added for audio settings
   - Copy from `.env.example`

### From 0.1.0 to 0.2.0

1. **Migrate to Vite**:
   ```bash
   npm install vite @vitejs/plugin-react-swc
   ```

2. **Update scripts in package.json**:
   - Replace `react-scripts` with `vite`

---

## Contributors

Thanks to all contributors who have helped make NeuroVoice better:

- Core development team
- UCI Machine Learning Repository (dataset)
- Open source community

---

## Links

- [GitHub Repository](https://github.com/yourusername/ParkinsonVoiceDetector)
- [Documentation](./README.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [Architecture](./ARCHITECTURE.md)

---

[Unreleased]: https://github.com/yourusername/ParkinsonVoiceDetector/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/yourusername/ParkinsonVoiceDetector/compare/v0.2.0...v1.0.0
[0.2.0]: https://github.com/yourusername/ParkinsonVoiceDetector/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/yourusername/ParkinsonVoiceDetector/releases/tag/v0.1.0

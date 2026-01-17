# Contributing to NeuroVoice

First off, thank you for considering contributing to NeuroVoice! It's people like you that make NeuroVoice such a great tool for early Parkinson's Disease detection.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Coding Guidelines](#coding-guidelines)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Style Guides](#style-guides)
- [Community](#community)

---

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to [conduct@neurovoice.app](mailto:conduct@neurovoice.app).

---

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- **Python** (v3.8 or higher)
- **Git** (latest version)

### Fork and Clone

1. **Fork** the repository on GitHub
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/ParkinsonVoiceDetector.git
   cd ParkinsonVoiceDetector
   ```
3. **Add upstream** remote:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/ParkinsonVoiceDetector.git
   ```

---

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates.

**When creating a bug report, include:**

```markdown
**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment:**
- OS: [e.g., Windows 11, macOS 14]
- Browser: [e.g., Chrome 120, Firefox 121]
- Node.js version: [e.g., 18.19.0]
- Python version: [e.g., 3.11.0]

**Additional context**
Add any other context about the problem here.
```

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues.

**When creating an enhancement suggestion, include:**

```markdown
**Is your feature request related to a problem?**
A clear and concise description of what the problem is.

**Describe the solution you'd like**
A clear and concise description of what you want to happen.

**Describe alternatives you've considered**
A clear and concise description of any alternative solutions or features you've considered.

**Additional context**
Add any other context or screenshots about the feature request here.
```

### Contributing Code

#### Types of Contributions We're Looking For

- **Bug fixes**: Fix issues with existing functionality
- **New features**: Add new capabilities to the application
- **Documentation**: Improve or add documentation
- **Tests**: Add or improve test coverage
- **Performance**: Optimize code for better performance
- **Accessibility**: Improve accessibility features
- **UI/UX**: Enhance user interface and experience
- **ML Models**: Improve machine learning models

---

## Development Setup

### Frontend Setup

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

### Backend Setup

```bash
# Navigate to backend directory
cd ml

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start development server
uvicorn main:app --reload --port 8000
```

### Running Tests

```bash
# Frontend tests
npm run test
npm run test:coverage

# Backend tests
cd ml
pytest
pytest --cov=app
```

---

## Coding Guidelines

### General Principles

1. **Write clean, readable code**
2. **Follow the DRY principle** (Don't Repeat Yourself)
3. **Keep functions small and focused**
4. **Write self-documenting code**
5. **Add comments for complex logic**
6. **Consider edge cases**
7. **Write tests for new features**

### JavaScript/React Guidelines

```javascript
// Good: Use functional components with hooks
const MyComponent = ({ title, onSubmit }) => {
  const [value, setValue] = useState('');

  const handleChange = useCallback((e) => {
    setValue(e.target.value);
  }, []);

  return (
    <div className="my-component">
      <h2>{title}</h2>
      <input value={value} onChange={handleChange} />
    </div>
  );
};

// Good: Destructure props
const Button = ({ children, onClick, variant = 'primary' }) => {
  return (
    <button className={`btn-${variant}`} onClick={onClick}>
      {children}
    </button>
  );
};

// Good: Use meaningful variable names
const isUserAuthenticated = user !== null;
const hasValidRecording = recording && recording.duration > 3;
```

### CSS/Tailwind Guidelines

```css
/* Use BEM naming convention for custom CSS */
.voice-recorder {
  /* Block */
}

.voice-recorder__waveform {
  /* Element */
}

.voice-recorder--recording {
  /* Modifier */
}

/* Use CSS custom properties for theming */
.button {
  background: var(--primary-500);
  color: var(--text-white);
  padding: var(--spacing-md);
}
```

### Python Guidelines

```python
# Good: Use type hints
def analyze_voice(audio_file: bytes, sample_rate: int = 44100) -> dict:
    """
    Analyze voice sample for Parkinson's biomarkers.

    Args:
        audio_file: Raw audio bytes
        sample_rate: Audio sample rate (default: 44100)

    Returns:
        Dictionary containing analysis results
    """
    pass

# Good: Use dataclasses for structured data
@dataclass
class AnalysisResult:
    risk_score: float
    confidence: float
    features: dict
    timestamp: datetime

# Good: Handle exceptions properly
try:
    result = process_audio(file)
except AudioProcessingError as e:
    logger.error(f"Audio processing failed: {e}")
    raise HTTPException(status_code=400, detail=str(e))
```

---

## Commit Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

| Type | Description |
|------|-------------|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation only changes |
| `style` | Changes that don't affect code meaning (formatting) |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `perf` | Code change that improves performance |
| `test` | Adding missing tests |
| `chore` | Changes to the build process or tools |
| `ci` | Changes to CI configuration |

### Examples

```bash
# Feature
feat(recording): add real-time waveform visualization

# Bug fix
fix(analysis): correct jitter calculation formula

# Documentation
docs(readme): add API endpoint documentation

# Style
style(navbar): update button hover states

# Refactor
refactor(auth): simplify login flow logic

# Performance
perf(ml): optimize feature extraction pipeline

# Test
test(api): add integration tests for /analyze endpoint

# Chore
chore(deps): update React to v19.1.0
```

### Commit Best Practices

1. **Keep commits atomic**: Each commit should represent a single logical change
2. **Write meaningful messages**: Explain why, not just what
3. **Reference issues**: Include issue numbers when applicable
4. **Sign commits**: Use GPG signing if possible

---

## Pull Request Process

### Before Submitting

1. **Update your fork**:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run tests locally**:
   ```bash
   npm run test
   npm run lint
   ```

3. **Update documentation** if needed

### PR Checklist

- [ ] Code follows the project's coding guidelines
- [ ] Tests have been added/updated
- [ ] Documentation has been updated
- [ ] Commit messages follow convention
- [ ] No new warnings or errors
- [ ] PR has a clear title and description

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix (non-breaking change)
- [ ] New feature (non-breaking change)
- [ ] Breaking change
- [ ] Documentation update

## How Has This Been Tested?
Describe tests that you ran

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review
- [ ] I have commented my code where necessary
- [ ] I have updated the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix/feature works
- [ ] New and existing tests pass locally
```

### Review Process

1. At least one maintainer must approve the PR
2. All CI checks must pass
3. No merge conflicts
4. Code review feedback must be addressed

---

## Style Guides

### File Naming

```
# React Components (PascalCase)
VoiceRecorder.jsx
AnalysisResult.jsx

# Utilities (camelCase)
audioHelpers.js
apiClient.js

# Styles (kebab-case)
voice-recorder.css
analysis-result.css

# Python (snake_case)
audio_processor.py
ml_model.py
```

### Directory Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Generic components
│   └── features/       # Feature-specific components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── services/           # API services
├── contexts/           # React contexts
├── styles/             # Global styles
└── assets/             # Static assets

ml/
├── app/                # Application code
├── models/             # ML model files
├── services/           # Business logic
├── utils/              # Utility functions
└── tests/              # Test files
```

### Import Order

```javascript
// 1. External libraries
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// 2. Internal components
import Button from '@/components/common/Button';
import Header from '@/components/layout/Header';

// 3. Hooks
import { useAuth } from '@/hooks/useAuth';
import { useVoiceRecorder } from '@/hooks/useVoiceRecorder';

// 4. Utils/Services
import { analyzeVoice } from '@/services/api';
import { formatDate } from '@/utils/date';

// 5. Types (if TypeScript)
import type { User, Recording } from '@/types';

// 6. Styles
import './styles.css';
```

---

## Community

### Getting Help

- **GitHub Discussions**: Ask questions and share ideas
- **Discord**: Join our community chat
- **Stack Overflow**: Tag questions with `neurovoice`

### Recognition

Contributors are recognized in:
- The README.md Contributors section
- Release notes
- Our website's contributor page

### Maintainers

- **Core Team**: Major architectural decisions
- **Reviewers**: Code review and approval
- **Triagers**: Issue triage and labeling

---

## Thank You!

Your contributions make NeuroVoice better for everyone. We appreciate your time and effort in helping us detect Parkinson's Disease earlier and improve lives.

---

<div align="center">

**Happy Contributing!**

</div>

# CLAUDE.md - AI Assistant Guide for Calculadora Web

## Project Overview

**Project Name**: Calculadora Web
**Type**: Flask-based Web Application
**Language**: Python 3.7+ (Backend), JavaScript (Frontend)
**Purpose**: A modern, responsive web calculator with visual interface supporting basic arithmetic operations

### Key Features
- Classic calculator interface with modern design
- 4 basic operations: addition (+), subtraction (-), multiplication (×), division (÷)
- Keyboard support for improved usability
- Client-side expression evaluation with parentheses support
- Mobile-responsive design
- Error handling for invalid inputs and division by zero

---

## Repository Structure

```
calculadora/
├── app.py                      # Flask application & API endpoints
├── requirements.txt            # Python dependencies
├── README.md                   # User-facing documentation
├── .gitignore                  # Git exclusions
├── templates/
│   └── index.html             # Main calculator UI
└── static/
    ├── css/
    │   └── style.css          # Calculator styles & theming
    └── js/
        └── script.js          # Client-side calculator logic
```

---

## Architecture & Technology Stack

### Backend (Flask)
- **Framework**: Flask 3.0.0
- **WSGI Server**: Gunicorn 21.2.0 (production)
- **Web Server**: Werkzeug 3.0.1 (development)

**Backend Responsibilities**:
- Serve the HTML template via root route (`/`)
- Provide calculation API endpoint (`/calculate` - POST)
- Handle error cases (division by zero, invalid operations)

### Frontend
- **HTML5**: Semantic structure with responsive meta tags
- **CSS3**: Grid layout, Flexbox, gradient backgrounds
- **Vanilla JavaScript**: No frameworks, pure DOM manipulation

**Frontend Responsibilities**:
- Display management and user input handling
- Client-side expression evaluation using `Function()` constructor
- Keyboard event listeners for enhanced UX
- Expression validation and safe evaluation

---

## Key Files & Their Purpose

### `app.py` (Backend - 43 lines)
**Purpose**: Flask server with two routes

**Routes**:
1. **`GET /`** - Renders the calculator interface
2. **`POST /calculate`** - API endpoint for calculations

**Key Functions**:
- `index()` - Serves `templates/index.html`
- `calculate()` - Processes JSON requests with `num1`, `num2`, and `operation`

**Error Handling**:
- Division by zero → 400 error with message
- Invalid operations → 400 error
- ValueError/Exception → Appropriate HTTP status codes

**Configuration**:
- Host: `0.0.0.0` (allows external connections)
- Port: `5000`
- Debug: `False` (production-ready)

### `templates/index.html` (Frontend Structure - 46 lines)
**Purpose**: Calculator UI markup

**Structure**:
- Container → Calculator → Display + Buttons grid
- 4×4 button grid with semantic classes
- Links to external CSS/JS via Flask's `url_for()`

**Button Categories**:
- `.btn-function` - Clear (C), Delete (←), Parentheses
- `.btn-number` - Digits 0-9 and decimal point
- `.btn-operator` - Math operations (+, -, ×, ÷)
- `.btn-equals` - Calculate result (=)

### `static/css/style.css` (Styling - 128 lines)
**Purpose**: Visual design and responsive layout

**Design System**:
- **Colors**: Dark theme (#2d2d2d calculator, #1a1a1a display)
- **Typography**: Segoe UI, 2.5rem display text
- **Layout**: CSS Grid (4 columns), 12px gap
- **Gradients**: Purple theme (#667eea → #764ba2)
- **Shadows**: Layered box-shadows for depth

**Button Color Scheme**:
- Numbers: Gray (#505050)
- Operators: Orange (#ff9500)
- Functions: Light gray (#a0a0a0)
- Equals: Green (#34c759)

**Responsive Breakpoint**: 480px (reduces font sizes and padding)

### `static/js/script.js` (Client Logic - 108 lines)
**Purpose**: Calculator state management and computation

**State Variables**:
- `displayValue` - Current display content
- `firstOperand` - Stored first number (currently unused in main logic)
- `waitingForSecondOperand` - State flag
- `operator` - Current operation (currently unused in main logic)

**Key Functions**:
1. `updateDisplay()` - Syncs state to DOM
2. `appendToDisplay(value)` - Handles input
3. `clearDisplay()` - Resets calculator
4. `deleteLast()` - Backspace functionality
5. `calculate()` - Evaluates expression
6. `evaluateExpression(expression)` - Safe evaluation with validation

**Security Measures**:
- Regex validation: `/^[0-9+\-*/.() ]+$/`
- Symbol replacement: × → *, ÷ → /
- Strict mode evaluation
- Finite number check
- Decimal precision rounding (10 decimal places)

**Keyboard Bindings**:
- `0-9` → Number input
- `+`, `-`, `*`, `/` → Operators
- `Enter`, `=` → Calculate
- `Escape`, `C` → Clear
- `Backspace` → Delete last
- `(`, `)` → Parentheses

---

## Development Workflows

### Local Development Setup

```bash
# Clone repository
git clone <repository-url>
cd calculadora

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run development server
python app.py

# Access at http://localhost:5000
```

### Testing Workflow

**Manual Testing Checklist**:
- [ ] Basic operations (5+3, 10-4, 6*7, 20/4)
- [ ] Decimal numbers (3.14 + 2.86)
- [ ] Complex expressions with parentheses ((5+3)*2)
- [ ] Division by zero error handling
- [ ] Keyboard shortcuts functionality
- [ ] Mobile responsiveness (resize browser)
- [ ] Clear and delete functions

**No automated tests exist** - Consider adding:
- Backend: `pytest` for API endpoint testing
- Frontend: Jest or similar for JS unit tests

### Deployment Workflow

**Production Deployment Platforms** (as documented in README.md):
1. **Render** (Recommended - Free tier)
2. **Railway** (Free with credits)
3. **PythonAnywhere** (Free tier available)
4. **Heroku** (Requires credit card)

**Production Configuration**:
- Server: Gunicorn (already in requirements.txt)
- Debug mode: Already set to `False`
- Host: `0.0.0.0` (already configured)

**Deployment Checklist**:
- [ ] Ensure `gunicorn` in requirements.txt ✓
- [ ] Set debug=False in app.py ✓
- [ ] Configure start command: `gunicorn app:app`
- [ ] Verify environment variables (if any added)
- [ ] Test all routes post-deployment

---

## Code Conventions & Best Practices

### Python (Backend)
- **Style**: Follow PEP 8 conventions
- **Docstrings**: Spanish-language docstrings for functions
- **Error Handling**: Use try-except with specific exceptions
- **JSON Responses**: Always use `jsonify()` for API responses
- **HTTP Status Codes**: Return appropriate codes (400, 500)

### JavaScript (Frontend)
- **Style**: camelCase for variables and functions
- **Scope**: Use `let` for mutable variables
- **String Concatenation**: Use template literals when appropriate
- **Event Handling**: addEventListener for keyboard events
- **Error Display**: Show errors temporarily (1.5s timeout)

### CSS
- **Reset**: Universal selector reset (`*`)
- **Units**: rem for fonts, px for spacing/borders
- **Colors**: Hex codes (#rrggbb format)
- **Naming**: Descriptive class names (`.btn-operator`, `.display-result`)
- **Mobile-first**: Base styles with media query overrides

### Git Practices
- **Commit Messages**: Spanish language, descriptive
- **Branch Strategy**: Feature branches prefixed with `claude/`
- **Excluded Files**: Python cache, virtual envs, IDE configs (see .gitignore)

---

## Important Context for AI Assistants

### When Making Changes

1. **Preserve Existing Functionality**
   - The calculator currently works client-side (evaluates in browser)
   - The `/calculate` endpoint exists but isn't actively used
   - Don't break keyboard support when modifying UI

2. **Maintain Language Consistency**
   - User-facing text: Spanish (es)
   - Code comments/docstrings: Spanish
   - Variable names: English (standard convention)

3. **Keep Dependencies Minimal**
   - No frontend frameworks (React, Vue, etc.) currently used
   - Avoid adding heavy dependencies without discussion
   - Prefer vanilla JavaScript solutions

4. **Security Considerations**
   - Never use `eval()` without validation (currently using `Function()` with regex validation)
   - Always validate numeric inputs
   - Sanitize user input before processing

### Common Modification Scenarios

**Adding New Operations**:
1. Update button in `templates/index.html`
2. Add operation handler in `static/js/script.js`
3. Consider updating backend `/calculate` endpoint if needed
4. Update README.md features list

**Styling Changes**:
1. Modify `static/css/style.css`
2. Test on mobile breakpoint (< 480px)
3. Maintain button color categories for UX consistency

**Backend API Changes**:
1. Update route in `app.py`
2. Add appropriate error handling
3. Return JSON responses with proper status codes
4. Consider if frontend needs updates

### Files to Avoid Modifying
- `.gitignore` - Well-configured for Python/Flask projects
- `requirements.txt` - Only modify when adding necessary dependencies
- Directory structure - Keep simple flat structure

### Files That May Need Updates Together
- `templates/index.html` + `static/js/script.js` - UI changes
- `static/css/style.css` + `templates/index.html` - Styling changes
- `app.py` + `requirements.txt` - Backend feature additions

---

## Current Limitations & Improvement Opportunities

### Known Limitations
1. **No Test Suite** - No automated tests for backend or frontend
2. **API Endpoint Unused** - `/calculate` endpoint exists but calculator runs client-side
3. **No Input History** - Calculator doesn't save calculation history
4. **Limited Error Messages** - Generic "Error" display on frontend
5. **No Advanced Operations** - No square root, power, modulo, etc.

### Suggested Improvements (For Discussion)
- Add scientific calculator mode
- Implement calculation history
- Add unit tests (pytest for backend, Jest for frontend)
- Consider using the `/calculate` endpoint for server-side validation
- Add CI/CD pipeline
- Implement accessibility features (ARIA labels, screen reader support)
- Add keyboard shortcut reference (help modal)

---

## Quick Reference

### Project Commands
```bash
# Install dependencies
pip install -r requirements.txt

# Run development server
python app.py

# Run with Gunicorn (production)
gunicorn app:app

# Freeze current dependencies
pip freeze > requirements.txt
```

### Git Workflow
```bash
# Current branch
git branch  # Should show: claude/claude-md-mi38k4p1yjdxqpgl-01WM1AMWMh5Sw5gEikywwWKF

# Commit changes
git add .
git commit -m "Descripción del cambio"

# Push to remote
git push -u origin claude/claude-md-mi38k4p1yjdxqpgl-01WM1AMWMh5Sw5gEikywwWKF
```

### Testing URLs
- Development: `http://localhost:5000`
- Production: Depends on deployment platform

---

## Questions to Ask Before Making Changes

1. Should this change affect both client-side and server-side logic?
2. Does this require updating the README.md for users?
3. Will this work on mobile devices (responsive design)?
4. Does this maintain the existing Spanish language convention?
5. Are there security implications (input validation, XSS, etc.)?
6. Should we add tests for this new functionality?
7. Does this require new dependencies in requirements.txt?

---

**Last Updated**: 2025-11-17
**Repository State**: Production-ready with deployment configuration
**Active Branch**: `claude/claude-md-mi38k4p1yjdxqpgl-01WM1AMWMh5Sw5gEikywwWKF`

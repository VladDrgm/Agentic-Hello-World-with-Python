# Agentic Hello World with Python - Number Guessing Game

An interactive web-based number guessing game built with Flask and Python.

## Description

This project is a fun, interactive number guessing game where players try to guess a random number between 1 and 100. The game features:

- 🎮 Interactive web interface
- 🎯 Real-time hints (higher/lower)
- 📊 Score system based on attempts
- 🎨 Modern, responsive design
- ✨ Animated victory screen with confetti
- 📝 Guess history tracking

## Architecture

The project follows a clean MVC architecture:
- **Model**: `app/game.py` - Game logic and state management
- **View**: `app/templates/` - HTML templates
- **Controller**: `app.py` - Flask routes and request handling
- **Static Assets**: CSS and JavaScript for styling and interactivity

## Requirements

- Python 3.x
- Flask 3.0.0
- Werkzeug 3.0.1

## Installation

1. Clone the repository:
```bash
git clone https://github.com/VladDrgm/Agentic-Hello-World-with-Python.git
cd Agentic-Hello-World-with-Python
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

Or install individually:
```bash
pip install Flask==3.0.0 Werkzeug==3.0.1
```

## Usage

1. Start the Flask development server:
```bash
python main.py
```

2. Open your web browser and navigate to:
```
http://localhost:5000
```

3. Start guessing numbers between 1 and 100!

## How to Play

1. Enter a number between 1 and 100 in the input field
2. Click "Guess" or press Enter
3. Follow the hints (higher/lower) to find the correct number
4. Try to guess the number in as few attempts as possible for a higher score!
5. Click "New Game" to start over

## Scoring System

- Maximum score: 1000 points (for guessing in 1 attempt)
- Each additional attempt reduces score by 50 points
- Minimum score: 100 points

## Project Structure

```
agentic-hello-world-python/
├── app.py                  # Flask application and routes
├── app/
│   ├── __init__.py        # Package initialization
│   ├── game.py            # Game logic
│   ├── templates/
│   │   └── index.html     # Main game interface
│   └── static/
│       ├── css/
│       │   └── style.css  # Styling
│       └── js/
│           └── game.js    # Client-side interactivity
├── hello.py               # Original hello world script
├── requirements.txt       # Python dependencies
└── README.md             # This file
```

## Features

### Backend (Python/Flask)
- Session-based game state management
- RESTful API endpoints
- Clean separation of concerns
- Comprehensive game logic with scoring

### Frontend
- Responsive design (mobile-friendly)
- Smooth animations and transitions
- Real-time feedback
- Confetti celebration effect
- Guess history tracking

## Development

The game uses:
- **Flask** for the web framework
- **Session storage** for maintaining game state
- **AJAX** for seamless user interactions
- **CSS animations** for visual effects

## License

This is a demonstration project showcasing Flask web development and interactive game design.

"""
Flask web application for the Number Guessing Game.
"""
from flask import Flask, render_template, request, session, redirect, url_for, jsonify
import os
from app.game import NumberGuessingGame


app = Flask(__name__, 
            template_folder='app/templates',
            static_folder='app/static')
app.secret_key = os.environ.get('SECRET_KEY', 'dev-secret-key-change-in-production')


def get_game():
    """Get or create a game instance from the session."""
    if 'game_state' not in session:
        game = NumberGuessingGame()
        session['game_state'] = {
            'target_number': game.target_number,
            'attempts': 0,
            'guesses': [],
            'is_won': False,
            'min_number': game.min_number,
            'max_number': game.max_number
        }
    
    # Reconstruct game from session
    game = NumberGuessingGame()
    game.target_number = session['game_state']['target_number']
    game.attempts = session['game_state']['attempts']
    game.guesses = session['game_state']['guesses']
    game.is_won = session['game_state']['is_won']
    game.min_number = session['game_state']['min_number']
    game.max_number = session['game_state']['max_number']
    
    return game


def save_game(game):
    """Save the game state to the session."""
    session['game_state'] = game.get_game_state()
    session['game_state']['target_number'] = game.target_number


@app.route('/')
def index():
    """Render the main game page."""
    game = get_game()
    return render_template('index.html', game_state=game.get_game_state())


@app.route('/guess', methods=['POST'])
def guess():
    """Process a player's guess."""
    game = get_game()
    
    if game.is_won:
        return jsonify({
            'valid': False,
            'message': 'Game already won! Start a new game.',
            'redirect': url_for('index')
        })
    
    guess_value = request.form.get('guess')
    result = game.make_guess(guess_value)
    
    save_game(game)
    
    return jsonify(result)


@app.route('/new-game')
def new_game():
    """Start a new game."""
    session.pop('game_state', None)
    return redirect(url_for('index'))


@app.route('/stats')
def stats():
    """Get current game statistics."""
    game = get_game()
    return jsonify(game.get_game_state())


if __name__ == '__main__':
    print("=" * 60)
    print("🎮 Number Guessing Game Server Starting...")
    print("=" * 60)
    print("\n📍 Open your browser and visit: http://localhost:8080")
    print("🛑 Press Ctrl+C to stop the server\n")
    app.run(debug=True, host='0.0.0.0', port=8080)

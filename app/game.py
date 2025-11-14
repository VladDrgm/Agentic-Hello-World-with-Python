"""
Game logic for the Number Guessing Game.
"""
import random


class NumberGuessingGame:
    """A number guessing game where players try to guess a random number."""
    
    def __init__(self, min_number=1, max_number=100):
        """
        Initialize a new game.
        
        Args:
            min_number: Minimum number in the range (default: 1)
            max_number: Maximum number in the range (default: 100)
        """
        self.min_number = min_number
        self.max_number = max_number
        self.target_number = random.randint(min_number, max_number)
        self.attempts = 0
        self.guesses = []
        self.is_won = False
        
    def make_guess(self, guess):
        """
        Process a player's guess.
        
        Args:
            guess: The number guessed by the player
            
        Returns:
            dict: Result containing status, message, and game state
        """
        try:
            guess = int(guess)
        except (ValueError, TypeError):
            return {
                'valid': False,
                'message': 'Please enter a valid number!',
                'hint': None
            }
            
        if guess < self.min_number or guess > self.max_number:
            return {
                'valid': False,
                'message': f'Please enter a number between {self.min_number} and {self.max_number}!',
                'hint': None
            }
            
        self.attempts += 1
        self.guesses.append(guess)
        
        if guess == self.target_number:
            self.is_won = True
            score = self.calculate_score()
            return {
                'valid': True,
                'correct': True,
                'message': f'Congratulations! You guessed it in {self.attempts} attempts!',
                'hint': None,
                'score': score,
                'attempts': self.attempts
            }
        elif guess < self.target_number:
            return {
                'valid': True,
                'correct': False,
                'message': 'Try again!',
                'hint': 'higher',
                'attempts': self.attempts
            }
        else:
            return {
                'valid': True,
                'correct': False,
                'message': 'Try again!',
                'hint': 'lower',
                'attempts': self.attempts
            }
    
    def calculate_score(self):
        """
        Calculate the player's score based on attempts.
        
        Returns:
            int: The calculated score
        """
        if not self.is_won:
            return 0
            
        # Perfect score for 1 attempt, decreasing with more attempts
        max_score = 1000
        penalty_per_attempt = 50
        score = max_score - (self.attempts - 1) * penalty_per_attempt
        return max(score, 100)  # Minimum score of 100
    
    def get_game_state(self):
        """
        Get the current state of the game.
        
        Returns:
            dict: Current game state
        """
        return {
            'attempts': self.attempts,
            'guesses': self.guesses,
            'is_won': self.is_won,
            'min_number': self.min_number,
            'max_number': self.max_number
        }
    
    def reset(self):
        """Reset the game to start a new round."""
        self.target_number = random.randint(self.min_number, self.max_number)
        self.attempts = 0
        self.guesses = []
        self.is_won = False

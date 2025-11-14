// Game JavaScript for handling user interactions
document.addEventListener('DOMContentLoaded', function() {
    const guessForm = document.getElementById('guessForm');
    const guessInput = document.getElementById('guessInput');
    const feedbackDiv = document.getElementById('feedback');
    const hintContainer = document.getElementById('hintContainer');
    const attemptsSpan = document.getElementById('attempts');
    const guessesList = document.getElementById('guessesList');

    if (guessForm) {
        guessForm.addEventListener('submit', function(e) {
            e.preventDefault();
            makeGuess();
        });
    }

    function makeGuess() {
        const guess = guessInput.value;
        
        if (!guess) {
            showFeedback('Please enter a number!', 'error');
            return;
        }

        // Disable input while processing
        guessInput.disabled = true;
        const submitBtn = guessForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = 'Guessing...';
        submitBtn.disabled = true;

        // Send guess to server
        fetch('/guess', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `guess=${encodeURIComponent(guess)}`
        })
        .then(response => response.json())
        .then(data => {
            handleGuessResult(data);
            
            // Re-enable input
            guessInput.disabled = false;
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
            guessInput.value = '';
            guessInput.focus();
        })
        .catch(error => {
            console.error('Error:', error);
            showFeedback('An error occurred. Please try again.', 'error');
            
            // Re-enable input
            guessInput.disabled = false;
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        });
    }

    function handleGuessResult(data) {
        if (!data.valid) {
            showFeedback(data.message, 'error');
            return;
        }

        if (data.correct) {
            showFeedback(data.message, 'success');
            showVictory(data.score, data.attempts);
        } else {
            showFeedback(data.message, 'info');
            updateAttempts(data.attempts);
            showHint(data.hint);
            addGuessToHistory(guessInput.value);
        }
    }

    function showFeedback(message, type) {
        feedbackDiv.textContent = message;
        feedbackDiv.className = `feedback ${type}`;
        feedbackDiv.style.display = 'block';

        // Auto-hide info messages after 3 seconds
        if (type === 'info') {
            setTimeout(() => {
                feedbackDiv.style.display = 'none';
            }, 3000);
        }
    }

    function showHint(hint) {
        if (!hint) {
            hintContainer.innerHTML = '';
            return;
        }

        const hintText = hint === 'higher' ? 'Go Higher!' : 'Go Lower!';
        hintContainer.innerHTML = `<div class="hint ${hint}">${hintText}</div>`;
    }

    function updateAttempts(attempts) {
        if (attemptsSpan) {
            attemptsSpan.textContent = attempts;
            
            // Add animation
            attemptsSpan.style.animation = 'none';
            setTimeout(() => {
                attemptsSpan.style.animation = 'pulse 0.5s ease-in-out';
            }, 10);
        }
    }

    function addGuessToHistory(guess) {
        if (!guessesList) {
            // Create guesses history section if it doesn't exist
            const gamePanel = document.querySelector('.game-panel');
            if (gamePanel) {
                const historySection = document.createElement('div');
                historySection.className = 'guesses-history';
                historySection.innerHTML = `
                    <h3>Previous Guesses:</h3>
                    <div class="guesses-list" id="guessesList"></div>
                `;
                gamePanel.appendChild(historySection);
                
                // Update the reference
                const newGuessesList = document.getElementById('guessesList');
                addBadgeToList(newGuessesList, guess);
            }
        } else {
            addBadgeToList(guessesList, guess);
        }
    }

    function addBadgeToList(listElement, guess) {
        const badge = document.createElement('span');
        badge.className = 'guess-badge';
        badge.textContent = guess;
        badge.style.animation = 'slideIn 0.3s ease-out';
        listElement.appendChild(badge);
    }

    function showVictory(score, attempts) {
        // Hide the game panel
        const gamePanel = document.querySelector('.game-panel');
        if (gamePanel) {
            gamePanel.style.display = 'none';
        }

        // Create and show victory screen
        const gameArea = document.querySelector('.game-area');
        const victoryScreen = document.createElement('div');
        victoryScreen.className = 'victory-screen';
        victoryScreen.innerHTML = `
            <div class="victory-content">
                <h2>🎉 Congratulations!</h2>
                <p class="victory-message">You guessed the number in <strong>${attempts}</strong> ${attempts === 1 ? 'attempt' : 'attempts'}!</p>
                <div class="score-display">Score: ${score}</div>
                <a href="/new-game" class="btn btn-primary">Play Again</a>
            </div>
        `;
        gameArea.innerHTML = '';
        gameArea.appendChild(victoryScreen);

        // Add confetti effect
        createConfetti();
    }

    function createConfetti() {
        const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = Math.random() * window.innerWidth + 'px';
                confetti.style.top = '-10px';
                confetti.style.opacity = '1';
                confetti.style.borderRadius = '50%';
                confetti.style.pointerEvents = 'none';
                confetti.style.zIndex = '9999';
                document.body.appendChild(confetti);

                const fall = confetti.animate([
                    { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                    { transform: `translateY(${window.innerHeight + 10}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
                ], {
                    duration: 3000 + Math.random() * 2000,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                });

                fall.onfinish = () => confetti.remove();
            }, i * 30);
        }
    }

    // Handle enter key in input
    if (guessInput) {
        guessInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                makeGuess();
            }
        });
    }
});

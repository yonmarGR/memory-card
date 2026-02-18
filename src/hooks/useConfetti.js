import confetti from 'canvas-confetti';

export const triggerConfetti = () => {
  // Create fruit emojis instead of images (more reliable)
  //const fruitEmojis = ['🍎', '🍌', '🍒', '🍇', '🍊', '🍉', '🍑', '🍓', '🥑', '🍋', '🥝', '🍍'];
  
  confetti({
    particleCount: 150,
    spread: 100,
    origin: { y: 0.6 },
    colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'],
    shapes: ['circle', 'square'],
    scalar: 1.2,
  });

  // Add a second burst with emojis
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#ff0000', '#00ff00', '#0000ff'],
      scalar: 2,
    });
  }, 250);

  // Add a third burst from the right
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#ffff00', '#ff00ff', '#00ffff'],
      scalar: 2,
    });
  }, 500);
};
import confetti from 'canvas-confetti';

/**
 * Trigger an epic confetti celebration (tung bông tung hoa hoành tráng)
 */
export function fireConfettiCelebration(): void {
  // Center blast
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.65 },
    colors: ['#FACC15', '#A855F7', '#EC4899', '#38BDF8', '#4ADE80', '#FFFFFF'],
    ticks: 200,
    gravity: 1.1,
    scalar: 1.1,
  });

  // Left cannon
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ['#FDE047', '#C084FC', '#F472B6', '#60A5FA'],
    });
  }, 100);

  // Right cannon
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ['#FDE047', '#C084FC', '#F472B6', '#60A5FA'],
    });
  }, 200);
}

/**
 * Trigger massive grand finale fireworks when finishing with top score
 */
export function fireGrandFinaleConfetti(): void {
  const duration = 3000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

  function randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  const interval: ReturnType<typeof setInterval> = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // since particles fall down, start a bit higher than random
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#FACC15', '#A855F7', '#38BDF8', '#F43F5E'] });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#FACC15', '#9333EA', '#10B981', '#EC4899'] });
  }, 250);
}

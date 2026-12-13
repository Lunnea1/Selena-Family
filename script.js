'use strict';

// Mobile navigation
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
function closeMenu() {
  navLinks.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}
menuToggle.addEventListener('click', () => {
  const opened = navLinks.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

// Play the tree animation as its section comes onto the screen.
// Pause offscreen so it doesn't run unnoticed. Replay when reentering from elsewhere.
// The user can always scroll normally into the next section.
const treeVideo = document.getElementById('tree-video');
const treeSection = document.getElementById('tree-story');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (treeVideo) {
    treeVideo.muted = true;       // Required for automatic playback on mobile.
    treeVideo.playsInline = true; // Helps playback stay inline on mobile.
    treeVideo.loop = true;        // Repeats the video.
}
let isVideoVisible = false;
const observer = new IntersectionObserver(entries => {
  const visible = entries[0].intersectionRatio >= 0.32;
  if (visible && !isVideoVisible) {
    if (!reducedMotion.matches) {
      treeVideo.currentTime = 0;
      treeVideo.play().catch(() => {
        // If autoplay is blocked, the poster image remains as a visual fallback.
      });
    }
  } else if (!visible && isVideoVisible) {
    treeVideo.pause();
  }
  isVideoVisible = visible;
}, {threshold: [0, 0.32, 0.65, 1]});
observer.observe(treeSection);
reducedMotion.addEventListener?.('change', () => {
  if (reducedMotion.matches) treeVideo.pause();
  else if (isVideoVisible) treeVideo.play().catch(() => {});
});



'use strict';

document.addEventListener('DOMContentLoaded', () => {

// Optional real media. Use a relative image / GIF / MP4 / WebM path and a descriptive caption.
// Example: worldModel: { src: 'assets/images/world-model-demo.mp4', alt: 'Observed clip and simulated continuation', caption: 'Observed video and MuJoCo continuation' }
// Null entries retain the explicitly labelled schematic or empty gallery.
const projectMedia = {
  worldModel: null,
  researchAgent: null
};

for (const [key, media] of Object.entries(projectMedia)) {
  if (!media || !media.src) continue;
  const slot = document.querySelector(`[data-media="${key}"]`);
  if (!slot) continue;
  const isVideo = /\.(mp4|webm)(?:[?#]|$)/i.test(media.src);
  const element = document.createElement(isVideo ? 'video' : 'img');
  if (isVideo) {
    element.controls = true;
    element.playsInline = true;
    element.preload = 'metadata';
    element.setAttribute('aria-label', media.alt || 'Project demonstration');
  } else {
    element.alt = media.alt || 'Project image';
  }
  element.addEventListener(isVideo ? 'loadedmetadata' : 'load', () => {
    slot.replaceChildren(element);
    const caption = document.querySelector(`[data-caption-for="${key}"]`);
    if (caption && media.caption) caption.textContent = media.caption;
    const reservedDemo = document.querySelector(`[data-demo-slot="${key}"]`);
    if (reservedDemo) reservedDemo.remove();
  }, { once: true });
  element.src = media.src;
}

const figureDialog = document.querySelector('#figure-dialog');
if (figureDialog && typeof figureDialog.showModal === 'function') {
  const image = document.querySelector('#figure-image');
  const caption = document.querySelector('#figure-caption');
  document.querySelectorAll('[data-lightbox]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const sourceImage = link.querySelector('img');
      if (!sourceImage) return;
      image.src = sourceImage.currentSrc || sourceImage.src;
      image.alt = sourceImage.alt || 'Enlarged research figure';
      caption.textContent = link.dataset.caption || '';
      figureDialog.showModal();
    });
  });
  figureDialog.querySelector('.dialog-close').addEventListener('click', () => figureDialog.close());
  figureDialog.addEventListener('click', event => {
    if (event.target !== figureDialog) return;
    const box = figureDialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) figureDialog.close();
  });
  figureDialog.addEventListener('close', () => { image.removeAttribute('src'); });
}

if ('IntersectionObserver' in window) {
  const navLinks = [...document.querySelectorAll('nav a')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver(entries => {
    const active = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!active) return;
    navLinks.forEach(link => {
      if (link.hash === `#${active.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-15% 0px -45% 0px', threshold: [0, 0.1, 0.5] });
  sections.forEach(section => observer.observe(section));
}

});

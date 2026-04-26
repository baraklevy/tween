const preview = document.querySelector('.project-preview');
const previewImg = preview.querySelector('img');
let mouseX = 0;
let mouseY = 0;
let rafId = null;

document.querySelectorAll('.project-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    previewImg.src = item.dataset.image;
    preview.classList.add('visible');
  });

  item.addEventListener('mouseleave', () => {
    preview.classList.remove('visible');
  });
});

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (rafId) return;
  rafId = requestAnimationFrame(() => {
    preview.style.left = mouseX + 'px';
    preview.style.top = mouseY + 'px';
    rafId = null;
  });
});

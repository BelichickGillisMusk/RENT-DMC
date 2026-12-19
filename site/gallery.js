(() => {
  const region = document.getElementById('photo-gallery');
  const image = document.getElementById('gallery-photo');
  const picker = document.getElementById('photo-picker');
  let photos = [];
  let current = 0;
  let touchStart = null;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.srcset = `${photo.small} 800w, ${photo.src} 1400w`;
    image.src = photo.small;
    image.alt = `${photo.title}. ${photo.caption}`;
    document.getElementById('full-photo').href = photo.src;
    document.getElementById('photo-title').textContent = photo.title;
    document.getElementById('photo-caption').textContent = photo.caption;
    document.getElementById('photo-count').textContent = `${current + 1} of ${photos.length}`;
    picker.value = String(current);
  }

  document.getElementById('previous').addEventListener('click', () => showPhoto(current - 1));
  document.getElementById('next').addEventListener('click', () => showPhoto(current + 1));
  picker.addEventListener('change', () => showPhoto(Number(picker.value)));
  region.addEventListener('keydown', event => {
    if (event.target === picker || !photos.length) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  image.addEventListener('touchstart', event => {
    touchStart = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY };
  }, { passive: true });
  image.addEventListener('touchend', event => {
    if (!touchStart || !photos.length) return;
    const deltaX = event.changedTouches[0].clientX - touchStart.x;
    const deltaY = event.changedTouches[0].clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
      showPhoto(current + (deltaX < 0 ? 1 : -1));
    }
  }, { passive: true });

  fetch('/gallery-data.json')
    .then(response => {
      if (!response.ok) throw new Error('Photo list unavailable');
      return response.json();
    })
    .then(data => {
      if (!Array.isArray(data) || !data.length) throw new Error('No photos available');
      photos = data;
      photos.forEach((photo, index) => {
        const option = document.createElement('option');
        option.value = String(index);
        option.textContent = `${index + 1}. ${photo.title}`;
        picker.append(option);
      });
      showPhoto(0);
      document.querySelector('.gallery-controls').hidden = false;
      document.querySelector('.gallery-select').hidden = false;
    })
    .catch(() => {
      document.getElementById('gallery-error').textContent = 'The photo list could not load. Refresh to try again, or call 628-999-3912.';
    });
})();

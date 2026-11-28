document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const closeLightbox = document.getElementById('closeLightbox');

  // Helper Function: Kisi bhi YouTube URL se clean Embed URL banane ke liye
  function getYouTubeEmbedUrl(url) {
    const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regExp);
    const videoId = (match && match[1]) ? match[1] : null;
    
    return videoId 
      ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1` 
      : url;
  }

  // Category Filter Logic
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      workCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // Open Image, Local Video, or YouTube Video in Fullscreen Modal
  workCards.forEach(card => {
    card.addEventListener('click', () => {
      const type = card.getAttribute('data-type');
      const src = card.getAttribute('data-src');

      if (type === 'youtube') {
        const embedUrl = getYouTubeEmbedUrl(src);
        lightboxContent.innerHTML = `<iframe src="${embedUrl}" style="width: 85vw; height: 80vh; border-radius: 14px; border: none;" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
      } else if (type === 'video') {
        lightboxContent.innerHTML = `<video src="${src}" controls autoplay controlslist="nodownload" oncontextmenu="return false;"></video>`;
      } else {
        lightboxContent.innerHTML = `<img src="${src}" alt="Portfolio Work" oncontextmenu="return false;">`;
      }

      lightbox.classList.add('open');
    });
  });

  // Close Modal
  function closeModal() {
    lightbox.classList.remove('open');
    lightboxContent.innerHTML = ''; // Stop video audio / clear content when closed
  }

  closeLightbox.addEventListener('click', closeModal);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeModal();
  });
});

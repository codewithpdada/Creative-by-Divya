// Creative by Divya — site interactions & 3D Character Cursor Tilt Effect

document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('nav a');
  const sections = Array.from(navLinks).map(link => {
    const id = link.getAttribute('href').replace('#', '');
    return document.getElementById(id);
  }).filter(Boolean);

  function setActiveLink() {
    let currentId = sections[0] ? sections[0].id : null;
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  // Smooth-scroll fallback for older browsers
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Mouse Cursor Face / Character 3D Tilt Effect
  const heroVisual = document.getElementById('heroVisual');
  const characterImg = document.getElementById('characterImg');

  if (heroVisual && characterImg) {
    document.addEventListener('mousemove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Mouse ki position center se calculate karna
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      // Rotation angles (3D tilt effect)
      const rotateY = (mouseX / (window.innerWidth / 2)) * 18;  // Left-Right tilt
      const rotateX = -(mouseY / (window.innerHeight / 2)) * 15; // Up-Down tilt

      characterImg.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    // Jab mouse screen se bahar jaye to wapas normal ho jaye
    document.addEventListener('mouseleave', () => {
      characterImg.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
    });
  }
});

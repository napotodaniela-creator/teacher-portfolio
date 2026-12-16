const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('primaryNav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

document.addEventListener('click', event => {
  if (toggle.getAttribute('aria-expanded') === 'true' &&
      !nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
});

document.getElementById('printCv').addEventListener('click', () => {
  const clearPrintMode = () => document.body.classList.remove('cv-print-mode');
  document.body.classList.add('cv-print-mode');
  window.addEventListener('afterprint', clearPrintMode, { once: true });
  window.print();
});
document.getElementById('year').textContent = new Date().getFullYear();

const electricityCarousel = document.querySelector('.electricity-carousel');
if (electricityCarousel) {
  const slides = [
    { src: 'assets/electricity-01.jpg', alt: 'Daniela presenting electricity learning materials with the activity display behind her', caption: 'Activity presentation', width: 1400, height: 1050 },
    { src: 'assets/electricity-02.jpg', alt: 'Class presentation with electricity posters and interactive materials', caption: 'Learning displays', width: 1400, height: 1050 },
    { src: 'assets/electricity-03.jpg', alt: 'Group members presenting an electricity activity and circuit task', caption: 'Group presentation', width: 1400, height: 1050 },
    { src: 'assets/electricity-04.jpg', alt: 'Participants exploring a simple electric circuit model', caption: 'Hands-on circuit model', width: 1050, height: 1400 },
    { src: 'assets/electricity-05.jpg', alt: 'Daniela presenting beside electricity learning displays', caption: 'Instructional materials', width: 1400, height: 1050 }
  ];
  const image = document.getElementById('electricityCarouselImage');
  const imageButton = image.closest('.gallery-image-button');
  const caption = document.getElementById('electricityCarouselCaption');
  const counter = document.getElementById('electricityCarouselCount');
  const indicators = [...electricityCarousel.querySelectorAll('.carousel-indicators button')];
  let activeSlide = 0;

  function showSlide(index) {
    activeSlide = (index + slides.length) % slides.length;
    const slide = slides[activeSlide];
    image.src = slide.src;
    image.alt = slide.alt;
    image.width = slide.width;
    image.height = slide.height;
    imageButton.setAttribute('aria-label', `View full image: ${slide.caption.toLowerCase()}`);
    imageButton.dataset.full = slide.src;
    imageButton.dataset.alt = slide.alt;
    imageButton.dataset.caption = slide.caption;
    caption.textContent = slide.caption;
    counter.textContent = `${activeSlide + 1} of ${slides.length}`;
    indicators.forEach((indicator, index) => indicator.setAttribute('aria-pressed', String(index === activeSlide)));
    const next = new Image();
    next.src = slides[(activeSlide + 1) % slides.length].src;
  }

  document.getElementById('electricityPrevious').addEventListener('click', () => showSlide(activeSlide - 1));
  document.getElementById('electricityNext').addEventListener('click', () => showSlide(activeSlide + 1));
  indicators.forEach((indicator, index) => indicator.addEventListener('click', () => showSlide(index)));
  electricityCarousel.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showSlide(activeSlide - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showSlide(activeSlide + 1); }
  });
}

const artifactDialog = document.getElementById('artifactImageDialog');
if (artifactDialog) {
  const previewImage = document.getElementById('artifactImageView');
  const previewCaption = document.getElementById('artifactImageCaption');
  const closePreview = document.getElementById('closeArtifactImage');
  let previousTrigger = null;

  document.querySelectorAll('.gallery-image-button').forEach(button => {
    button.addEventListener('click', () => {
      previousTrigger = button;
      previewImage.src = button.dataset.full;
      previewImage.alt = button.dataset.alt || '';
      previewCaption.textContent = button.dataset.caption || '';
      artifactDialog.showModal();
    });
  });

  closePreview.addEventListener('click', () => artifactDialog.close());
  artifactDialog.addEventListener('click', event => {
    if (event.target === artifactDialog) artifactDialog.close();
  });
  artifactDialog.addEventListener('close', () => {
    previewImage.removeAttribute('src');
    if (previousTrigger) previousTrigger.focus();
  });
}

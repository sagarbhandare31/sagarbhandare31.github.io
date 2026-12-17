const skillsGrid = document.querySelector('#skillsGrid');
skills.forEach(([name, desc], i) => {
  const el = document.createElement('div');
  el.className = 'skill';
  el.innerHTML = `<div class="ico">${['◈','⌘','⌬','⌁','◇','▤','▱','▣','↗','◉','◌','◎'][i]}</div><div class="skill-text"><strong>${name}</strong><small>${desc}</small></div>`;
  skillsGrid.append(el);
});

const projectsGrid = document.querySelector('#projectsGrid');
projects.forEach(p => {
  const el = document.createElement('article');
  el.className = 'project-card';
  const artContent = p.thumb
    ? `<img class="thumb-img" src="${p.thumb}" alt="${p.name} thumbnail" loading="lazy">`
    : `<span class="project-symbol">${p.symbol}</span>`;
  el.innerHTML = `
    <div class="project-art" style="--art:${p.art}">
      <span class="project-platform">${p.platform}</span>
      ${artContent}
    </div>
    <div class="project-body">
      <h3>${p.name}</h3>
      <p>${p.summary}</p>
      <div class="project-foot">
        <span class="tag">${p.category}</span>
        <button class="text-btn" data-project="${p.id}">Details →</button>
      </div>
    </div>`;
  projectsGrid.append(el);
});

function getYouTubeEmbedUrl(url) {
  if (!url) return '';
  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&mute=1&start=0&rel=0&playsinline=1`;
  }
  return url;
}

function getVideoEmbed(url, title = 'Gameplay video') {
  if (!url) return '';
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return `<video class="media-video" src="${url}" controls autoplay muted playsinline preload="metadata"></video>`;
  }
  const embedSrc = getYouTubeEmbedUrl(url);
  return `<iframe class="media-video" src="${embedSrc}" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
}

function getStoreIcon(label) {
  const l = label.toLowerCase();
  if (l.includes('google play') || l.includes('play store')) return '▶';
  if (l.includes('app store') || l.includes('ios')) return '';
  if (l.includes('steam')) return '◈';
  return '↗';
}

// LIGHTBOX STATE FOR PROJECT DETAILS SCREENSHOTS
const lightbox = document.querySelector('#screenshotLightbox');
const lightboxImg = document.querySelector('#lightboxImg');
const lightboxCaption = document.querySelector('#lightboxCaption');
let activeModalShots = [];
let activeModalProjectName = '';
let currentLightboxIndex = 0;

function openLightbox(index) {
  if (!activeModalShots.length) return;
  currentLightboxIndex = (index + activeModalShots.length) % activeModalShots.length;
  const src = activeModalShots[currentLightboxIndex];
  lightboxImg.src = src;
  lightboxImg.alt = `${activeModalProjectName} screenshot ${currentLightboxIndex + 1}`;
  lightboxCaption.textContent = `${activeModalProjectName} — Screenshot ${currentLightboxIndex + 1} of ${activeModalShots.length}`;
  lightbox.classList.add('open');
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
}

if (lightbox) {
  document.querySelector('#closeLightbox').addEventListener('click', closeLightbox);
  document.querySelector('#prevShot').addEventListener('click', () => openLightbox(currentLightboxIndex - 1));
  document.querySelector('#nextShot').addEventListener('click', () => openLightbox(currentLightboxIndex + 1));
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
}

const modal = document.querySelector('#projectModal');
const modalContent = document.querySelector('#modalContent');

function openProject(id) {
  const p = projects.find(x => x.id === id);
  if (!p) return;
  document.querySelector('#modalTitle').textContent = p.name;

  // Store buttons (Google Play / App Store / Steam Store) placed prominently at top of details
  const storeLinks = Array.isArray(p.links)
    ? p.links.filter(([label]) => !/gameplay\s*video/i.test(label))
    : [];

  const topStoresHTML = storeLinks.length
    ? `<div class="modal-top-links">${storeLinks.map(([label, url]) =>
        `<a class="store-btn" href="${url}" target="_blank" rel="noopener"><span class="store-ico">${getStoreIcon(label)}</span>${label} ↗</a>`
      ).join('')}</div>`
    : '';

  let mediaHTML = '';
  activeModalShots = [];
  activeModalProjectName = p.name;

  if (p.hideMedia) {
    if (Array.isArray(p.highlights) && p.highlights.length) {
      mediaHTML = `
        <div class="detail-media-block">
          <h3>Key System Highlights</h3>
          <div class="highlights-grid">
            ${p.highlights.map(([label, desc]) => `
              <div class="highlight-card">
                <strong>${label}</strong>
                <p>${desc}</p>
              </div>`).join('')}
          </div>
        </div>`;
    }
  } else {
    const hasVideo = Boolean(p.video && p.video.trim());
    const validShots = Array.isArray(p.screenshots) ? p.screenshots.filter(Boolean) : [];
    activeModalShots = validShots;

    // Only render the Gameplay Video section when a video URL is actually available
    const videoSectionHTML = hasVideo
      ? `<div class="detail-media-block">
           <h3>Gameplay Video</h3>
           <div class="video-frame">
             ${getVideoEmbed(p.video, `${p.name} gameplay video`)}
           </div>
         </div>`
      : '';

    // Adjust screenshot layout when video is omitted (larger, balanced 2-column showcase grid)
    const shotsSectionHTML = validShots.length
      ? `<div class="detail-media-block">
           <div class="detail-section-head">
             <h3>Screenshots</h3>
             <span class="shot-count">${validShots.length} images · Click to expand</span>
           </div>
           <div class="gallery ${hasVideo ? '' : 'gallery-expanded'}">${validShots.map((src, idx) => `
             <button type="button" class="shot-tile" data-shot-idx="${idx}" aria-label="View ${p.name} screenshot ${idx + 1}">
               <img src="${src}" alt="${p.name} screenshot ${idx + 1}" loading="lazy">
               <span class="shot-zoom">⤢ View</span>
             </button>`).join('')}</div>
         </div>`
      : '';

    mediaHTML = videoSectionHTML + shotsSectionHTML;
  }

  const roleHTML = Array.isArray(p.role)
    ? `<ul>${p.role.map(item => `<li>${item}</li>`).join('')}</ul>`
    : `<p>${p.role}</p>`;

  modalContent.innerHTML = `
    <div class="modal-top-bar">
      <p class="modal-meta-line"><strong>${p.category}</strong> · ${p.platform}</p>
      ${topStoresHTML}
    </div>
    <p class="modal-desc">${p.summary}</p>
    ${mediaHTML}
    <h3>Role &amp; Responsibilities</h3>
    ${roleHTML}`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  modal.scrollTop = 0;
  const modalBox = modal.querySelector('.modal-box');
  if (modalBox) modalBox.scrollTop = 0;
  requestAnimationFrame(() => { modal.scrollTop = 0; });

  history.replaceState(null, '', `#project/${p.id}`);
}

function closeProject() {
  closeLightbox();
  modal.classList.remove('open');
  modal.scrollTop = 0;
  modalContent.innerHTML = '';
  document.body.style.overflow = '';
  if (location.hash.startsWith('#project/')) history.replaceState(null, '', '#projects');
}

modalContent.addEventListener('click', e => {
  const tile = e.target.closest('[data-shot-idx]');
  if (tile) openLightbox(Number(tile.dataset.shotIdx));
});

projectsGrid.addEventListener('click', e => {
  const b = e.target.closest('[data-project]');
  if (b) openProject(b.dataset.project);
});
document.querySelector('#closeModal').addEventListener('click', closeProject);
modal.addEventListener('click', e => {
  if (e.target === modal) closeProject();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    } else {
      closeProject();
    }
  } else if (lightbox && lightbox.classList.contains('open')) {
    if (e.key === 'ArrowLeft') openLightbox(currentLightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentLightboxIndex + 1);
  }
});

function routeHash() {
  if (location.hash.startsWith('#project/')) openProject(location.hash.split('/')[1]);
}
window.addEventListener('hashchange', routeHash);
routeHash();

const menuBtn = document.querySelector('#menuBtn');
const nav = document.querySelector('#navlinks');
menuBtn.addEventListener('click', () => {
  const shown = nav.classList.toggle('show');
  menuBtn.setAttribute('aria-expanded', String(shown));
  menuBtn.textContent = shown ? '×' : '☰';
});
nav.addEventListener('click', e => {
  if (e.target.closest('a')) {
    nav.classList.remove('show');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  }
});

const sections = [...document.querySelectorAll('main section[id]')];
const navAnchors = [...nav.querySelectorAll('a')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  }), { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(s => observer.observe(s));
}

document.querySelector('#year').textContent = new Date().getFullYear();

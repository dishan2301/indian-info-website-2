// Initialize fresh page markup again when Next.js reuses this script after navigation.
window.initializeEasytimeContact = function initializeEasytimeContact() {
  const page = document.querySelector('.easytime-page') || document.body;
  if (page.dataset.easytimeContactInitialized === 'true') return;
  page.dataset.easytimeContactInitialized = 'true';
const tourViews = {
  today: ['ILLUSTRATIVE OVERVIEW', 'Today’s attendance', ['42|Present', '3|Late', '4|Absent'], ['RK|Ravi Kumar|09:28 AM · Present', 'PS|Priya Shah|09:24 AM · Present', 'AS|Amit Singh|09:19 AM · Late']],
  team: ['TEAM VIEW', 'Your workforce', ['18|Operations', '16|Production', '9|HR'], ['RK|Ravi Kumar|Operations · Present', 'PS|Priya Shah|Production · Present', 'AK|Anjali Kapoor|HR · Present']],
  late: ['EXCEPTIONS', 'Late arrivals', ['3|Today', '11|This week', '91%|On time'], ['AS|Amit Singh|19 min late', 'NR|Neha Rao|31 min late', 'DV|Dev Verma|18 min late']],
  report: ['REPORTING', 'Attendance report', ['87%|Present', '91%|On time', '23|Working days'], ['OCT|October summary|Attendance data ready', 'HR|Human Resources|100% present', 'OPS|Operations|94% present']]
};
document.querySelectorAll('.tour-tab').forEach(button => button.addEventListener('click', () => {
  const view = tourViews[button.dataset.tour];
  document.querySelector('#tour-label').textContent = view[0];
  document.querySelector('#tour-title').textContent = view[1];
  document.querySelector('#tour-stats').innerHTML = view[2].map(item => { const [value, label] = item.split('|'); return `<span><b>${value}</b>${label}</span>`; }).join('');
  document.querySelector('#tour-list').innerHTML = view[3].map(item => { const [initials, name, detail] = item.split('|'); return `<p><i>${initials}</i><b>${name}</b><small>${detail}</small></p>`; }).join('');
  document.querySelectorAll('.tour-tab').forEach(tab => tab.classList.toggle('active', tab === button));
}));

const tourShell = document.querySelector('.software-tour .tour-shell');
if (tourShell) {
  const screens = [
    ['/easytime/assets/software-demo/admin.webp', 'Attendance overview', 'Daily arrivals, departments, and attendance status'],
    ['/easytime/assets/software-demo/employee.webp', 'Employee self-service', 'Personal attendance, working hours, and leave details'],
    ['/easytime/assets/software-demo/hr.webp', 'HR approvals', 'Employee status, leave distribution, and workforce trends'],
    ['/easytime/assets/software-demo/attendance.webp', 'Workforce reports', 'Present, late, absent, and regularization insights']
  ];
  if (!tourShell.querySelector('.saas-playback')) tourShell.insertAdjacentHTML('beforeend', `<div class="saas-playback"><div class="saas-screen-brand" aria-label="EasyTime Online"><span aria-hidden="true">E</span><strong>EasyTime <small>Online</small></strong></div>${screens.map(([src]) => `<img src="${src}" alt="SmartHR illustrative workflow screen" loading="lazy" decoding="async">`).join('')}<div class="saas-caption"><small>SMARTHR WORKFLOW REFERENCE</small><span></span></div><div class="saas-progress"><i></i></div></div>`);
  const slides = [...tourShell.querySelectorAll('.saas-playback img')]; const caption = tourShell.querySelector('.saas-caption span'); let slide = 0;
  const loadTourImages = () => {
    tourShell.querySelectorAll('img[data-tour-src]').forEach(image => {
      image.src = image.dataset.tourSrc;
      delete image.dataset.tourSrc;
    });
  };
  let observer;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      loadTourImages();
      observer.disconnect();
    }, { rootMargin: '280px 0px' });
    observer.observe(tourShell.querySelector('.saas-playback'));
  } else {
    loadTourImages();
  }
  const showSlide = () => {
    const next = slides[slide];
    if (!next.classList.contains('active') && (!next.complete || !next.naturalWidth)) return;
    slides.forEach((image, index) => image.classList.toggle('active', index === slide));
    caption.textContent = `${screens[slide][1]} · ${screens[slide][2]}`;
    const progress = tourShell.querySelector('.saas-progress i');
    progress.style.animation = 'none';
    void progress.offsetWidth;
    progress.style.animation = '';
  };
  tourShell.addEventListener('load', event => {
    if (event.target === slides[slide] && !event.target.classList.contains('active')) showSlide();
  }, true);
  showSlide();
  const timer = setInterval(() => {
    if (!tourShell.isConnected) { clearInterval(timer); observer?.disconnect(); window.removeEventListener('easytime-feature-step', onFeatureStep); return; }
    slide = (slide + 1) % slides.length;
    showSlide();
    window.dispatchEvent(new CustomEvent('easytime-slide-change', { detail: slide }));
  }, 10000);
  function onFeatureStep(event) {
    if (!tourShell.isConnected) return;
    slide = event.detail % slides.length;
    showSlide();
  }
  window.addEventListener('easytime-feature-step', onFeatureStep);
}

};
window.initializeEasytimeContact();

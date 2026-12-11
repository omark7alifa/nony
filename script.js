// Intro + local music controls for the Vodca page.
const intro = document.getElementById('intro');
const enter = document.getElementById('enter');
const musicButton = document.getElementById('musicbutton');
const musicLabel = document.getElementById('music-label');
const audio = document.getElementById('site-audio');

enter?.addEventListener('click', () => {
  intro?.classList.add('is-hidden');
  document.body.classList.remove('locked');
  window.setTimeout(() => intro?.setAttribute('aria-hidden', 'true'), 850);
});

musicButton?.addEventListener('click', async () => {
  if (!audio) return;
  if (audio.paused) {
    try {
      await audio.play();
      musicButton.classList.add('playing');
      musicButton.setAttribute('aria-pressed', 'true');
      if (musicLabel) musicLabel.textContent = 'MUSIC ON';
    } catch {
      if (musicLabel) musicLabel.textContent = 'ADD TRACK';
window.alert('تعذر تشغيل الموسيقى. تأكد من وجود الملف assets/no-quiero-tus-besos.mp3');    }
  } else {
    audio.pause();
    musicButton.classList.remove('playing');
    musicButton.setAttribute('aria-pressed', 'false');
    if (musicLabel) musicLabel.textContent = 'MUSIC OFF';
  }
});

audio?.addEventListener('ended', () => {
  musicButton?.classList.remove('playing');
  musicButton?.setAttribute('aria-pressed', 'false');
  if (musicLabel) musicLabel.textContent = 'MUSIC OFF';
});

(() => {
  'use strict';
  const assets = new URL('.', document.currentScript.src);
  const welcomeId = '1LlPN7p4O2yi_NnXa3ssbsN7lqI2F8aw3';

  // Only the public welcome lesson is hosted here. Drive remains the fallback.
  function clear(host) {
    const video = host.querySelector('video');
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    host.replaceChildren();
    delete host.dataset.current;
  }

  function show(host, lesson, isDoc) {
    if (host.dataset.current === lesson.id && host.firstElementChild) return;
    clear(host);
    host.dataset.current = lesson.id;
    function drive() {
      const frame = document.createElement('iframe');
      frame.title = lesson.t;
      frame.allow = 'autoplay; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      frame.src = 'https://drive.google.com/file/d/' + encodeURIComponent(lesson.id) + '/preview';
      host.replaceChildren(frame);
    }
    if (isDoc || lesson.id !== welcomeId) {
      drive();
      return;
    }
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('aria-label', lesson.t);
    video.poster = new URL('cover-intro.jpg', assets).href;
    video.addEventListener('error', () => {
      if (video.parentNode === host && host.dataset.current === lesson.id) drive();
    }, {once: true});
    host.replaceChildren(video);
    video.src = new URL('bienvenida.mp4', assets).href;
  }

  window.AulaVideo = {show, clear};
})();

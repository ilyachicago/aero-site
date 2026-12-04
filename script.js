
// Видео на фоне героя грузим только на широких экранах,
// на мобильных оставляем постер — экономим трафик.
if (window.matchMedia('(min-width: 768px)').matches) {
  var video = document.querySelector('.hero-video');
  if (video) {
    var source = document.createElement('source');
    source.src = 'video/hero.mp4';
    source.type = 'video/mp4';
    video.appendChild(source);
    video.load();
    video.play().catch(function () {});
  }
}

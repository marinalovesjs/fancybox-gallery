// Инициализируем fancyBox для всех ссылок с data-fancybox="gallery"
Fancybox.bind('[data-fancybox="gallery"]', {
  Thumbs: {
    autoStart: false,
  },
  Toolbar: {
    display: ["zoom", "slideshow", "fullscreen", "close"],
  },
  animated: true,
  dragToClose: true,
});

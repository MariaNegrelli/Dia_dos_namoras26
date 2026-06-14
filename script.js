const swiper = new Swiper('.swiper', {
  loop: true,
  slidesPerView: 2,
  spaceBetween: 10,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  grabCursor: true,
  touchRatio: 1,
  breakpoints: {
    600: {
        loop: true,
        slidesPerView: 4,
        spaceBetween: 15,
    }
  }
});

const popupOverlay = document.getElementById('popupOverlay');
const popupText = document.getElementById('popupText');
const popupClose = document.querySelector('.popup-close');

function openPopup(message) {
  popupText.textContent = message;
  popupOverlay.classList.add('visible');
}

function closePopup() {
  popupOverlay.classList.remove('visible');
}

document.querySelectorAll('.swiper-slide img').forEach((image) => {
  image.addEventListener('click', () => {
    const message = image.dataset.popup || 'Detalhe do nosso momento.';
    openPopup(message);
  });
});

popupClose.addEventListener('click', closePopup);
popupOverlay.addEventListener('click', (event) => {
  if (event.target === popupOverlay) {
    closePopup();
  }
});

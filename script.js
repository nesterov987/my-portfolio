
const header = document.querySelector('.header');

let lastScrollY = window.scrollY;
let accumulatedScroll = 0;

const scrollThreshold = 25;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    const scrollDifference = currentScrollY - lastScrollY;

    lastScrollY = currentScrollY;

    // В самом верху страницы Header всегда виден
    if (currentScrollY <= 0) {
        header.classList.remove('header-hidden');
        accumulatedScroll = 0;
        return;
    }

    // Движение вниз
    if (scrollDifference > 0) {
        accumulatedScroll = 0;
        header.classList.add('header-hidden');
    }

    // Движение вверх
    else if (scrollDifference < 0) {
        accumulatedScroll += Math.abs(scrollDifference);

        if (accumulatedScroll >= scrollThreshold) {
            header.classList.remove('header-hidden');
            accumulatedScroll = 0;
        }
    }
});



const lightBoxButton = document.querySelector('.btn.open-lightbox');
const lightBoxImg = document.querySelector('.lightbox img');
const lightBox = document.querySelector('.lightbox');

const closeButton = document.querySelector('.lightboxClose');
const prevButton = document.querySelector('.lightboxPrev');
const nextButton = document.querySelector('.lightboxNext');

const screenshots = [
    './images/screenW1.png',
    './images/screenW2.png'
];

let currentImage = 0;

// Показываем выбранный скриншот
function showImage(index) {
    currentImage = index;
    lightBoxImg.src = screenshots[currentImage];
}

// Открываем Lightbox
function openLightbox() {
    showImage(0);
    lightBox.classList.add('active');
}

// Закрываем Lightbox
function closeLightbox() {
    lightBox.classList.remove('active');
}

// Следующий скриншот
function nextImage() {
    currentImage++;

    if (currentImage >= screenshots.length) {
        currentImage = 0;
    }

    showImage(currentImage);
}

// Предыдущий скриншот
function prevImage() {
    currentImage--;

    if (currentImage < 0) {
        currentImage = screenshots.length - 1;
    }

    showImage(currentImage);
}

// Обработчики кнопок
lightBoxButton.addEventListener('click', openLightbox);
closeButton.addEventListener('click', closeLightbox);
nextButton.addEventListener('click', nextImage);
prevButton.addEventListener('click', prevImage);

// Закрытие по клику на фон
lightBox.addEventListener('click', (event) => {
    if (event.target === lightBox) {
        closeLightbox();
    }
});

// Управление клавиатурой
document.addEventListener('keydown', (event) => {
    if (!lightBox.classList.contains('active')) return;

    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowRight') nextImage();
    if (event.key === 'ArrowLeft') prevImage();
});

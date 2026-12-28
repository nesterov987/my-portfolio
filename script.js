const header = document.querySelector('.header')
let lastScrollY = window.scrollY;
let headerOffset = 0;
const headerHeight = header.offsetHeight;
const scrollThreshold = 5;

window.addEventListener('scroll', ()=> {
    const currentScrollY = window.scrollY;
    const scrollDifference = currentScrollY - lastScrollY;
    
    if (currentScrollY <= 0) {
    headerOffset = 0;
    }
    if (Math.abs(scrollDifference) < scrollThreshold) {
        return;
    }

    //  движение
    if (scrollDifference > 0) {
        headerOffset = headerOffset - scrollDifference * 1.2;
    } else {
        headerOffset = headerOffset - scrollDifference * 0.5;
    }

    //  инерция
    headerOffset *= 0.9;

    //  ограничения
    if (headerOffset > 0 ){
        headerOffset = 0;
    }
    if (headerOffset < -headerHeight){
        headerOffset = -headerHeight;
    }

    header.style.transform = `translateY(${headerOffset}px)`;

    lastScrollY = currentScrollY;
});


const lightBoxButton = document.querySelector('.btn.open-lightbox')
const lightBoxImg = document.querySelector(".lightbox img")
const lightBox = document.querySelector('.lightbox')

lightBoxButton.addEventListener('click',() => {
    lightBoxImg.src = "./images/screenW1.png";
    lightBox.classList.add('active')
})
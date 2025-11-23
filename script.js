const menuOpenBtn = document.querySelector("#open");
const menuCloseBtn = document.querySelector("#close");
const navlinks =document.querySelectorAll(".nav-menu .nav-link");

menuOpenBtn.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});
menuCloseBtn.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
});
navlinks.forEach((navlink) => {
    navlink.addEventListener("click", () => {
        document.body.classList.remove("show-mobile-menu");
    });
})

const swiper = new Swiper('.slider-wrapper', {
    direction: 'horizontal',
    loop: true,
    spaceBetween: 25,
    grabCursor: true,

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,

    },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    scrollbar: {
        el: '.swiper-scrollbar',
    },

    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3, // <— add value (example: 3)
        }
    }
});

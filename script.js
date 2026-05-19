

var swiper = new Swiper(".mySwiper", {

  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  breakpoints: {

    0: {
      slidesPerView: 1,
    },

    768: {
      slidesPerView: 2,
    },

    992: {
      slidesPerView: 3,
    }

  }

});




var testimonialSwiper = new Swiper(".testimonialSwiper", {

  slidesPerView: 2,
  spaceBetween: 20,
  loop: true,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  breakpoints: {

    0: {
      slidesPerView: 1,
    },

    992: {
      slidesPerView: 2,
    }

  }

});




const fadeElements = document.querySelectorAll(".fade-up");

function fadeAnimation() {

  fadeElements.forEach((element) => {

    const top = element.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){
      element.classList.add("active");
    }

  });

}

window.addEventListener("scroll", fadeAnimation);

fadeAnimation();
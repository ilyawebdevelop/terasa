import * as flsFunctions from "./modules/functions.js";
import "./modules/jquery-3.7.1.min.js";

import UIkit from "./../../node_modules/uikit/dist/js/uikit.min.js";
import Icons from './../../node_modules/uikit/dist/js/uikit-icons.js';

import './components.js';

flsFunctions.isWebp();

// Import swiper
import Swiper, { Navigation, Pagination, Autoplay, Mousewheel, EffectFade, Thumbs, Scrollbar } from 'swiper';
Swiper.use([Navigation, Pagination, Autoplay, Mousewheel, EffectFade, Thumbs, Scrollbar]);

UIkit.use(Icons);


let hasSubmenuElements = document.querySelectorAll('.has-submenu');
hasSubmenuElements?.forEach(hasSubmenuElement => {
  let subMenu = hasSubmenuElement.querySelector('.sub-menu');
  const wrapper = document.createElement('div');
  wrapper.setAttribute('uk-dropdown', '');
  subMenu.parentNode.insertBefore(wrapper, subMenu);
  wrapper.appendChild(subMenu);
});

// Инициализация слайдера introSlider
const introSlider = document.querySelector('.introSlider');
var mySwiperIntro = new Swiper(introSlider, {
  slidesPerView: 1,
  speed: 1500,
  spaceBetween: 10,
  effect: 'fade',
  autoplay: {
    delay: 8000,
  },
  // loop: true,
  fadeEffect: {
    crossFade: true
  },
  navigation: {
    prevEl: document.querySelector('.intro .navArrowPrev'),
    nextEl: document.querySelector('.intro .navArrowNext'),
  },
  pagination: {
    el: document.querySelector('.intro .swiper-pagination'),
    clickable: true,
    type: 'bullets',
  },
});

const swiperInstances = [];
// Инициализация слайдера productCatSlider
document.querySelectorAll('.productCatSlider').forEach(n => {

  const productCatSlider = new Swiper(n, {
    slidesPerView: 3,
    spaceBetween: 24,
    speed: 600,
    observer: true,
    navigation: {
      prevEl: n.closest('.sliderW').querySelector('.navArrowPrev'),
      nextEl: n.closest('.sliderW').querySelector('.navArrowNext'),
    },
    scrollbar: {
      el: n.closest('.sliderW').querySelector('.swiper-scrollbar'),
      draggable: true,
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 2,
      },
      1400: {
        slidesPerView: 3,
      },
    },
  });
  swiperInstances.push(productCatSlider);
});
console.log(swiperInstances);

UIkit.util.on('.catalog-tabs', 'beforeshow', function () {
  console.log('УРА!!!');

  setTimeout(function () {
    swiperInstances.forEach(el => {
      el.update();
      el.slideTo(0);
    });
  }, 500);

});

const swiperInstancesPortf = [];
// Инициализация слайдера portfolioSlider
document.querySelectorAll('.portfolioSlider').forEach(n => {

  const portfolioSlider = new Swiper(n, {
    slidesPerView: 'auto',
    spaceBetween: 24,
    speed: 600,
    observer: true,
    navigation: {
      prevEl: n.closest('.sliderW').querySelector('.navArrowPrev'),
      nextEl: n.closest('.sliderW').querySelector('.navArrowNext'),
    },
    scrollbar: {
      el: n.closest('.sliderW').querySelector('.swiper-pagination'),
      draggable: true,
    },
  });
  swiperInstancesPortf.push(portfolioSlider);
});
console.log(swiperInstancesPortf);

UIkit.util.on('.portfolio-tabs', 'beforeshow', function () {
  console.log('УРА!!!');

  setTimeout(function () {
    swiperInstancesPortf.forEach(el => {
      el.update();
      el.slideTo(0);
    });
  }, 500);

});

// Инициализация слайдера advMainSlider
const advMainSlider = document.querySelector('.advMainSlider');
var mySwiperAdvMain = new Swiper(advMainSlider, {
  slidesPerView: 2,
  speed: 1500,
  // spaceBetween: 24,
  // autoplay: {
  //   delay: 8000,
  // },
  // loop: true,
  navigation: {
    nextEl: document.querySelector('.advMain .navArrowNext'),
  },
  pagination: {
    el: document.querySelector('.advMain .swiper-pagination'),
    clickable: true,
    type: 'bullets',
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    576: {
      slidesPerView: 2,
    },
  },
});

// Инициализация слайдера aboutThumbSlider
const aboutSliderThumb = document.querySelector('.aboutThumbSlider');
var mySwiperAboutThumb = new Swiper(aboutSliderThumb, {
  slidesPerView: 4,
  spaceBetween: 4,
  direction: "horizontal",
  speed: 600,
  freeMode: true,
  watchSlidesProgress: true,
  mousewheel: true,
});

// Инициализация слайдера aboutSlider
const aboutSlider = document.querySelector('.aboutSlider');
var mySwiperAbout = new Swiper(aboutSlider, {
  slidesPerView: 1,
  spaceBetween: 10,
  speed: 600,
  freeMode: true,
  effect: 'fade',
  fadeEffect: {
    crossFade: true
  },
  thumbs: { // указываем на превью слайдер
    swiper: mySwiperAboutThumb // указываем имя превью слайдера
  },
  navigation: {
    prevEl: aboutSliderThumb.closest('.aboutThumbSliderW').querySelector('.navArrowPrev'),
    nextEl: aboutSliderThumb.closest('.aboutThumbSliderW').querySelector('.navArrowNext'),
  },
});

// Инициализация слайдера partnersSlider
const partnersSlider = document.querySelector('.partnersSlider');
var mySwiperPartners = new Swiper(partnersSlider, {
  slidesPerView: 6,
  speed: 800,
  spaceBetween: 60,
  autoplay: {
    delay: 3000,
  },
  navigation: {
    prevEl: partnersSlider?.closest('.sliderW').querySelector('.navArrowPrev'),
    nextEl: partnersSlider?.closest('.sliderW').querySelector('.navArrowNext'),
  },
  pagination: {
    el: partnersSlider?.closest('.sliderW').querySelector('.swiper-pagination'),
    clickable: true,
    type: 'bullets',
  },
  breakpoints: {
    0: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    576: {
      slidesPerView: 3,
      spaceBetween: 15,
    },
    992: {
      slidesPerView: 4,
      spaceBetween: 35,
    },
    1200: {
      slidesPerView: 5,
      spaceBetween: 35,
    },
    1500: {
      slidesPerView: 6,
      spaceBetween: 60,
    },
  },
});
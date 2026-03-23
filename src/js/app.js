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
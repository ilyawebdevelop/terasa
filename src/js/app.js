import * as flsFunctions from "./modules/functions.js";
import "./modules/jquery-3.7.1.min.js";
import { Fancybox } from "./modules/fancybox.esm.js";
import UIkit from "./../../node_modules/uikit/dist/js/uikit.min.js";
import Icons from './../../node_modules/uikit/dist/js/uikit-icons.js';
import ClipboardJS from 'clipboard';
import "./../../node_modules/page-scroll-to-id/jquery.malihu.PageScroll2id.js";

import './components.js';

flsFunctions.isWebp();

// Import swiper
import Swiper, { Navigation, Pagination, Autoplay, Mousewheel, EffectFade, Thumbs, Scrollbar } from 'swiper';
Swiper.use([Navigation, Pagination, Autoplay, Mousewheel, EffectFade, Thumbs, Scrollbar]);

UIkit.use(Icons);

Fancybox.bind("[data-fancybox]", {
  closeButton: false,
});

(function ($) {
  $(window).on("load", function () {
    $("a[rel='m_PageScroll2id']").mPageScroll2id({
      offset: 150,
      scrollSpeed: 50,
    });
  });
})(jQuery);


let hasSubmenuElements = document.querySelectorAll('.has-submenu');
hasSubmenuElements?.forEach(hasSubmenuElement => {
  let subMenu = hasSubmenuElement.querySelector('.sub-menu');
  const wrapper = document.createElement('div');
  wrapper.setAttribute('uk-dropdown', '');
  subMenu.parentNode.insertBefore(wrapper, subMenu);
  wrapper.appendChild(subMenu);
});

const mediaQueryMin992 = window.matchMedia('(min-width: 992px)');
const mediaQueryMax991 = window.matchMedia('(max-width: 991px)');
if (mediaQueryMin992.matches) {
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
  });
}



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


UIkit.util.on('.catalog-tabs', 'beforeshow', function () {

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
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 10,
      },
      576: {
        slidesPerView: 2,
        spaceBetween: 10,
      },
      1200: {
        slidesPerView: 'auto',
        spaceBetween: 24,
      },
    },
    navigation: {
      prevEl: n.closest('.sliderW').querySelector('.navArrowPrev'),
      nextEl: n.closest('.sliderW').querySelector('.navArrowNext'),
    },
    pagination: {
      el: n.closest('.sliderW').querySelector('.swiper-pagination'),
      clickable: true,
      type: 'bullets',
    },
  });
  swiperInstancesPortf.push(portfolioSlider);
});

UIkit.util.on('.portfolio-tabs', 'beforeshow', function () {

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
      spaceBetween: 10,
    },
    576: {
      slidesPerView: 1,
      spaceBetween: 0,
    },
    992: {
      slidesPerView: 1,
    },
    1400: {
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
  pagination: {
    el: aboutSlider?.querySelector('.swiper-pagination'),
    clickable: true,
    type: 'bullets',
  },
  navigation: {
    prevEl: aboutSliderThumb?.closest('.aboutThumbSliderW').querySelector('.navArrowPrev'),
    nextEl: aboutSliderThumb?.closest('.aboutThumbSliderW').querySelector('.navArrowNext'),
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

// Инициализация слайдера reviewsVideoSlider
document.querySelectorAll('.reviewsVideoSlider').forEach(n => {
  const mySwiperReviews = new Swiper(n, {
    slidesPerView: 4,
    spaceBetween: 20,
    speed: 600,
    autoplay: true,
    navigation: {
      prevEl: n.closest('.sliderW').querySelector('.navArrowPrev'),
      nextEl: n.closest('.sliderW').querySelector('.navArrowNext'),
    },
    pagination: {
      el: n.querySelector('.swiper-pagination'),
      clickable: true,
      type: 'bullets',
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 10,
      },
      576: {
        slidesPerView: 2,
        spaceBetween: 10,
      },
      768: {
        slidesPerView: 3,
      },
      1200: {
        slidesPerView: 4,
      },
    },
  });
});

// Инициализация слайдера category-intro-slider
const categoryIntroSlider = document.querySelector('.category-intro-slider');
var mySwiperCategoryIntro = new Swiper(categoryIntroSlider, {
  slidesPerView: 4,
  speed: 800,
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 3000,
  },
  navigation: {
    nextEl: categoryIntroSlider?.closest('.sliderW').querySelector('.navArrowNext'),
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
    },
    1500: {
      slidesPerView: 4,
    },
  },
});

// Инициализация слайдера productCardSlider
document.querySelectorAll('.productCardSlider').forEach(n => {
  const mySwiperProductCard = new Swiper(n, {
    slidesPerView: 1,
    spaceBetween: 20,
    speed: 600,
    // autoplay: true,
    navigation: {
      prevEl: n.closest('.productCard').querySelector('.navArrowPrev'),
      nextEl: n.closest('.productCard').querySelector('.navArrowNext'),
    },
    pagination: {
      el: n.closest('.productCard').querySelector('.swiper-pagination'),
      clickable: true,
      type: 'bullets',
    },
  });
});

// Инициализация слайдера productOneSlider
document.querySelectorAll('.productOneSlider').forEach(n => {
  const mySwiperProductsOne = new Swiper(n, {
    slidesPerView: 4,
    spaceBetween: 20,
    speed: 600,
    // autoplay: true,
    navigation: {
      prevEl: n.closest('.sliderW').querySelector('.navArrowPrev'),
      nextEl: n.closest('.sliderW').querySelector('.navArrowNext'),
    },
    pagination: {
      el: n.querySelector('.swiper-pagination-block'),
      clickable: true,
      type: 'bullets',
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 15,
      },
      768: {
        spaceBetween: 20,
        slidesPerView: 2,
      },
      1200: {
        slidesPerView: 3,
      },
      1600: {
        slidesPerView: 4,
      },
    },
  });
});

// Инициализация слайдера productTwoSlider
document.querySelectorAll('.productTwoSlider').forEach(n => {
  const mySwiperProductsTwo = new Swiper(n, {
    slidesPerView: 4,
    spaceBetween: 20,
    speed: 600,
    // autoplay: true,
    navigation: {
      prevEl: n.closest('.sliderW').querySelector('.navArrowPrev'),
      nextEl: n.closest('.sliderW').querySelector('.navArrowNext'),
    },
    pagination: {
      el: n.querySelector('.swiper-pagination-block'),
      clickable: true,
      type: 'bullets',
    },
    breakpoints: {
      0: {
        slidesPerView: 2,
        spaceBetween: 10,
      },
      768: {
        spaceBetween: 20,
        slidesPerView: 2,
      },
      1200: {
        slidesPerView: 3,
      },
      1600: {
        slidesPerView: 4,
      },
    },
  });
});

const wrappersProductMain = document.querySelectorAll('.productMainSliderW');

wrappersProductMain.forEach((wrapper) => {
  // Находим слайдеры внутри текущего родителя
  const thumbSlider = wrapper.querySelector('.productMainThumbSlider');
  const mainSlider = wrapper.querySelector('.productMainSlider');

  // 1. Инициализируем слайдер миниатюр (thumbs)
  const swiperThumbs = new Swiper(thumbSlider, {
    spaceBetween: 10,
    slidesPerView: 5,
    freeMode: true,
    watchSlidesProgress: true,
  });

  // 2. Инициализируем основной слайдер и привязываем к нему thumbs
  const swiperMain = new Swiper(mainSlider, {
    spaceBetween: 10,
    navigation: {
      nextEl: wrapper.querySelector('.navArrowNext'),
      prevEl: wrapper.querySelector('.navArrowPrev'),
    },
    thumbs: {
      swiper: swiperThumbs, // Привязка к экземпляру выше
    },
  });
});


const mediaQueryMax767 = window.matchMedia('(max-width: 767px)');
if (mediaQueryMax767.matches) {
  // Инициализация слайдера stepsSlider
  const stepsSlider = document.querySelector('.stepsSlider');
  var mySwiperSteps = new Swiper(stepsSlider, {
    slidesPerView: 4,
    speed: 800,
    loop: true,
    spaceBetween: 20,
    autoplay: {
      delay: 3000,
    },
  });
}

// Инициализация слайдера galSlider
const galSlider = document.querySelector('.galSlider');
var mySwiperGal = new Swiper(galSlider, {
  slidesPerView: 2,
  speed: 800,
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 3000,
  },
  navigation: {
    prevEl: galSlider?.closest('.sliderW').querySelector('.navArrowPrev'),
    nextEl: galSlider?.closest('.sliderW').querySelector('.navArrowNext'),
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
  },
});

document.querySelectorAll('.teamSlider').forEach(n => {
  const productTeam = new Swiper(n, {
    slidesPerView: 4,
    spaceBetween: 20,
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
      1200: {
        slidesPerView: 3,
      },
      1400: {
        slidesPerView: 4,
      },
    },
  });
});

document.querySelectorAll('.profitSlider').forEach(n => {
  const mySwiperProfit = new Swiper(n, {
    slidesPerView: 4,
    spaceBetween: 20,
    speed: 600,
    observer: true,
    navigation: {
      prevEl: n.closest('.sliderW').querySelector('.navArrowPrev'),
      nextEl: n.closest('.sliderW').querySelector('.navArrowNext'),
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 2,
      },
      1200: {
        slidesPerView: 3,
      },
      1400: {
        slidesPerView: 4,
      },
    },
  });
});

document.querySelectorAll('.prodDocSlider').forEach(n => {
  const prodDocSwiper = new Swiper(n, {
    slidesPerView: 1,
    spaceBetween: 20,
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
        slidesPerView: 2,
        spaceBetween: 10,
      },
      992: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
    },
  });
});

// Инициализация слайдера stocksSlider
const stocksSlider = document.querySelector('.stocksSlider');
var mySwiperStock = new Swiper(stocksSlider, {
  slidesPerView: 1,
  spaceBetween: 10,
  speed: 600,
  freeMode: true,
  effect: 'fade',
  fadeEffect: {
    crossFade: true
  },
  pagination: {
    el: stocksSlider?.querySelector('.swiper-pagination'),
    clickable: true,
    type: 'bullets',
  },
});

function createScript(url, type) {
  if (!url) return;
  return new Promise((resolve, reject) => {
    const script = document.querySelector(`script[src="${url}"]`);
    if (script) resolve(script); else {
      const htmlScript = document.createElement("script");
      htmlScript.src = url;
      if (type) htmlScript.type = type;
      htmlScript.onload = () => {
        resolve(htmlScript);
      };
      htmlScript.onerror = () => {
        reject(new Error(`Не удалось загрузить скрипт: ${url}`));
      };
      document.head.appendChild(htmlScript);
    }
  });
}
function map() {
  const maps = document.querySelectorAll(".map");
  if (maps.length) {
    maps.forEach(map => {
      const options = {
        root: null,
        rootMargin: "0px",
        scrollMargin: "0px",
        threshold: .01
      };
      function callback(entries, observer) {
        entries.forEach(entry => {
          const target = entry.target;
          if (entry.isIntersecting) {
            createScript("https://api-maps.yandex.ru/2.1/?apikey=75680958-53e3-4fd2-930e-493fa1053b2d&lang=ru_RU", "text/javascript").then(() => handlerCreateMap(target));
            observer.unobserve(target);
          }
        });
      }
      const observer = new IntersectionObserver(callback, options);
      observer.observe(map);
    });
    function handlerCreateMap(map) {
      const center = JSON.parse(map.dataset.center);
      const zoom = Number(map.dataset.zoom);
      const iconHref = map.dataset.icon;
      let objectMark = {};
      if (iconHref) objectMark = {
        iconLayout: "default#image",
        iconImageHref: iconHref,
        iconImageSize: [48, 48],
        iconImageOffset: [-24, -24]
      };
      function init() {
        const htmlMap = new ymaps.Map(map, {
          center,
          zoom
        });
        const placemark = new ymaps.Placemark(center, {}, objectMark);
        htmlMap.geoObjects.add(placemark);
        htmlMap.controls.remove("geolocationControl");
        htmlMap.controls.remove("searchControl");
        htmlMap.controls.remove("trafficControl");
        htmlMap.controls.remove("typeSelector");
        htmlMap.controls.remove("fullscreenControl");
        htmlMap.controls.remove("rulerControl");
      }
      ymaps.ready(init);
    }
  }
}

map();

let copyBtnArray = document.querySelectorAll('.copyBtn');
copyBtnArray.forEach(el => {
  var clipboard = new ClipboardJS(el);
  clipboard.on('success', function (e) {
    console.log('Action:', e.action);
    console.log('Text:', e.text);
    el.classList.add('copied');
    e.clearSelection();

    UIkit.notification('Скопировано');

  });
});

let shopFilter = document.querySelector('.shopFilter');
let shopFilterClose = document.querySelector('.shopFilterClose');
let shopFilterBtn = document.querySelector('.shopFilterBtn');
if (mediaQueryMax991.matches) {

}
shopFilterClose?.addEventListener('click', () => {
  shopFilter.classList.add('hidden');
});
shopFilterBtn?.addEventListener('click', () => {
  shopFilter.classList.toggle('hidden');
});
const swiper1 = new Swiper(".mySwiper1", {
    slidesPerView: 4,
    pagination: {
        el: ".mySwiper1 .swiper-pagination",
        clickable: true
      },
    navigation: {
        nextEl: ".mySwiper1 .custom-next",
        prevEl: ".mySwiper1 .custom-prev",
    },
    breakpoints: {
        1171: { slidesPerView: 4 },
        795: { slidesPerView: 3 },
        551: { slidesPerView: 2 },
        250: { slidesPerView: 1,
            spaceBetween: 400
         }
    }
});

const swiper2 = new Swiper(".mySwiper2", {
    slidesPerView: 3,

    pagination: {
        el: ".mySwiper2 .swiper-pagination",
        clickable: true
      },
    navigation: {
        nextEl: ".selection__btns .custom-next",
        prevEl: ".selection__btns .custom-prev",
    },
    breakpoints: {
        1086: { slidesPerView: 3 },
        880: { slidesPerView: 2 },
        250: { slidesPerView: 1 }
    }
});
const swiper3 = new Swiper(".mySwiper3", {
    slidesPerView: 3,
 
    pagination: {
        el: ".selection__inner .swiper-pagination",
        clickable: true
    },
    navigation: {
        nextEl: ".selection__btns.supplies .custom-next",
        prevEl: ".selection__btns.supplies .custom-prev",
    },
    breakpoints: {
        1086: { slidesPerView: 3 },
        880: { slidesPerView: 2 },
        250: { slidesPerView: 1 }
    }
});
const swiper4 = new Swiper(".mySwiper4", {
    slidesPerView: 'auto',
    spaceBetween: 10,
    
    pagination: {
        el: ".mySwiper4 .swiper-pagination",
        clickable: true
    },
    
});
const swiperCompany = new Swiper(".mySwiperCompany", {
    slidesPerView: 'auto',       
    spaceBetween: 20,
    loop: true,              
    pagination: {
        el: ".mySwiperCompany .swiper-pagination",
        clickable: true,
    },
    
    breakpoints: {
        1024: { slidesPerView: 2 }, 
        600: { slidesPerView: 1 }  
    }
});
const swiperAdvantages = new Swiper(".mySwiperAdvantages", {
    slidesPerView: '3',            
    pagination: {
        el: ".mySwiperAdvantages .swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".mySwiperAdvantages .custom-next",
        prevEl: ".mySwiperAdvantages .custom-prev",
    },
    breakpoints: { 
        1200: { slidesPerView: 3, spaceBetween: 0 },
        820: { slidesPerView: 2, spaceBetween: 24 }, 
        0: { slidesPerView: 1, spaceBetween: 24 }
    }
});
const swiper = new Swiper(".myswiperPhoto", {
    slidesPerView: 4,       
    spaceBetween: 20,       
    loop: false,             
    pagination: {
        el: ".myswiperPhoto .swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        1500: {
            slidesPerView: 4,   
        },
        992: {
            slidesPerView: 3,   
        },
        768: {
            slidesPerView: 2,  
        },
        0: {
            slidesPerView: 1,   
        }
    }
});


ymaps.ready(function () {
        var myMap = new ymaps.Map("map", {
            center: [55.921011, 37.525621], // координаты центра
            zoom: 17,
            controls: []
        });

        var myPlacemark = new ymaps.Placemark([55.921011, 37.525621], {
            balloonContent: 'Наш склад',
            hintContent: 'Склад компании'
        }, {
            preset: 'islands#redIcon',
            iconCaption: 'Мы здесь'
        });


        myMap.geoObjects.add(myPlacemark);
});

document.querySelectorAll('.answers__accordion-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const item = toggle.closest('.answers__accordion-item');
    item.classList.toggle('active');
  });
});

const tabs = document.querySelectorAll(".product__tab");
const items = document.querySelectorAll(".product__items");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        // снять активность со всех табов
        tabs.forEach(t => t.classList.remove("active"));
        // скрыть все блоки
        items.forEach(i => i.classList.remove("active"));

        // активировать выбранный таб
        tab.classList.add("active");
        const target = tab.getAttribute("data-tab");
        document.getElementById(target).classList.add("active");
    });
});



const tabsProduct = document.querySelectorAll('.product-item__tab');
const contents = document.querySelectorAll('.product-item__tab-content');

tabsProduct.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    tabsProduct.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));

    tab.classList.add('active');
    contents[index].classList.add('active');
  });
});


const modal = document.getElementById('modal');
const openBtn = document.querySelector('.open-modal-btn');

if (openBtn && modal) {
    openBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.add('active');
        document.body.classList.add('modal-open');
    });
}

if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.classList.remove('modal-open');
        }
    });
}
const oneclick_modal = document.getElementById('oneclick_modal');
const openBtn2 = document.querySelector('.open-oneclick_modal-btn');

if (openBtn2 && oneclick_modal) {
    openBtn2.addEventListener('click', (e) => {
        e.preventDefault();
        oneclick_modal.classList.add('active');
        document.body.classList.add('modal-open');
    });
}

if (oneclick_modal) {
    oneclick_modal.addEventListener('click', (e) => {
        if (e.target === oneclick_modal) {
            modal.classList.remove('active');
            document.body.classList.remove('modal-open');
        }
    });
}

const mobileAddressBtn = document.querySelector('.mobile-header .header__top-item.address');
const modalOverlay = document.querySelector('.modal-overlay');
const modalAddress = document.querySelector('.modal-address.mobile');

modalAddress.addEventListener('click', (e) => {
  e.stopPropagation(); // блокируем всплытие
});

mobileAddressBtn.addEventListener('click', (e) => {
    e.preventDefault();
    modalOverlay.classList.add('active');
    document.body.classList.add('modal-open'); 
});

// закрытие по клику на фон
modalOverlay.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        modalOverlay.classList.remove('active');
        document.body.classList.remove('modal-open');
    }
});

const catalogMenu = document.querySelector('.catalog-menu');
const mobileMenu = document.querySelector('.mobile-menu');
const menuIcon = document.querySelector('.menu-toggle-icon');

catalogMenu.addEventListener('click', (e) => {

    if (window.innerWidth <= 614) {
        const isOpen = mobileMenu.classList.toggle('active');
        document.body.classList.toggle('modal-open', isOpen);

        // переключаем иконку
        menuIcon.src = isOpen ? '/img/icons/close.svg' : './img/icons/menu.svg';
    }
});



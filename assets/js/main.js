  "use strict";

  const triggers = document.querySelectorAll('.cat_circle');
  const modals = [
    document.getElementById('modal1'),
    document.getElementById('modal2'),
    document.getElementById('modal3'),
    document.getElementById('modal4')
  ];

  // Открытие модалок
  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (modals[index]) {
        modals[index].style.display = 'block';
        document.body.style.overflow = 'hidden'; // блокируем скролл
      }
    });
  });

  // Закрытие: по кнопке "Закрыть ×"
  document.querySelectorAll('.close-btn').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      if (modals[index]) {
        modals[index].style.display = 'none';
        document.body.style.overflow = '';
      }
    });
  });

  // Закрытие: по клику на бэкдроп или пустое пространство внутри .modal
  modals.forEach(modal => {
    if (!modal) return;

    modal.addEventListener('click', (e) => {
      // Закрываем, если кликнули НЕ по .modal-content
      if (!e.target.closest('.modal-content')) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
  });

  // (Опционально) Закрытие по нажатию Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modals.forEach(modal => {
        if (modal.style.display === 'block') {
          modal.style.display = 'none';
          document.body.style.overflow = '';
        }
      });
    }
  });

  /* слайдер */
const navLinks = document.querySelectorAll(".excurs_nav");
const images = [...document.querySelectorAll(".slider_track img")];
const slider = document.querySelector(".slider");
const sliderTrack = document.querySelector(".slider_track");

// ======== DRAG-SLIDER =========

let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (e) => {
    isDown = true;
    slider.classList.add("active");
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener("mouseleave", () => {
    isDown = false;
});

slider.addEventListener("mouseup", () => {
    isDown = false;
});

slider.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5; // скорость прокрутки
    slider.scrollLeft = scrollLeft - walk;
});

// === Touch (мобилки) ===
slider.addEventListener("touchstart", (e) => {
    startX = e.touches[0].pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener("touchmove", (e) => {
    const x = e.touches[0].pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5;
    slider.scrollLeft = scrollLeft - walk;
});

// ====== ФИЛЬТРАЦИЯ ======
navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        navLinks.forEach(n => n.classList.remove("active"));
        this.classList.add("active");

        const category = this.dataset.category;

        // очищаем трек перед добавлением новых элементов
        sliderTrack.innerHTML = "";

        images.forEach(img => {
            if (category === "all" || img.dataset.category === category) {
                sliderTrack.appendChild(img);
            }
        });

        slider.scrollLeft = 0;
    });
});


/* ----------------- */


document.addEventListener('DOMContentLoaded', () => {
  const banner = document.querySelector('.banner');
  const upButton = document.querySelector('.arr_up');

  if (!banner || !upButton) return;

  // Получаем высоту фиксированного header'а
  const header = document.querySelector('header'); // или уточните селектор, если нужно
  const headerHeight = header ? header.offsetHeight : 0;

  // Observer: следим, когда баннер уходит ВЫШЕ области под header'ом
  const observer = new IntersectionObserver(
    ([entry]) => {
      // entry.boundingClientRect.top — расстояние от ВЕРХА баннера до верха viewport
      // Мы считаем, что баннер "ушёл", если его верх поднялся ВЫШЕ headerHeight
      if (entry.boundingClientRect.top < headerHeight) {
        // Баннер ушёл под header → показываем кнопку
        upButton.classList.remove('hidden');
      } else {
        // Баннер ещё виден под header → скрываем кнопку
        upButton.classList.add('hidden');
      }
    },
    {
      // Проверяем на каждом кадре (можно и без threshold)
      threshold: 0
    }
  );

  observer.observe(banner);
});
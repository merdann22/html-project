const repairProjectImages = [
    {
        id: 1,
        url: "./img/types-repair/img-repair-projects/repair-projects1.png",
    },
    {
        id: 2,
        url: "./img/types-repair/img-repair-projects/repair-projects3.png",
    },
    {
        id: 3,
        url: "./img/types-repair/img-repair-projects/repair-projects2.png",
    },
    {
        id: 4,
        url: "./img/types-repair/img-repair-projects/repair-projects4.png",
    }
];

let repairCurrentIndex = 0;

// ----------------------
// Desktop изображения
// ----------------------

const desktopRepairImages = document.querySelector('.desktop-repair-images');

if (desktopRepairImages) {
    desktopRepairImages.innerHTML = repairProjectImages.map(item => `
        <div class="images${item.id}">
            <img src="${item.url}" alt="">
        </div>
    `).join('');
}

// ----------------------
// Mobile слайдер
// ----------------------

const sliderRepairImages = document.querySelector('.repair-slider-container');

if (sliderRepairImages) {
    sliderRepairImages.innerHTML = repairProjectImages.map((item, index) => `
        <img
            class="images ${index === 0 ? 'active' : ''}"
            src="${item.url}"
            alt="">
    `).join('');
}

// ----------------------
// Функция обновления
// ----------------------

function updateRepairSlider() {

    document.querySelectorAll('.repair-slider-container .images')
        .forEach((img, index) => {

            img.classList.toggle('active', index === repairCurrentIndex);

        });

}

// ----------------------
// Кнопки
// ----------------------

const nextBtn = document.querySelector('.nextRepairBtn');
const prevBtn = document.querySelector('.prevRepairBtn');

nextBtn?.addEventListener('click', function () {

    repairCurrentIndex++;

    if (repairCurrentIndex >= repairProjectImages.length) {
        repairCurrentIndex = 0;
    }

    updateRepairSlider();

});

prevBtn?.addEventListener('click', function () {

    repairCurrentIndex--;

    if (repairCurrentIndex < 0) {
        repairCurrentIndex = repairProjectImages.length - 1;
    }

    updateRepairSlider();

});


updateRepairSlider();


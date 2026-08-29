const repairProjectImages = [
    {
        id: 1,
        url: "./img/types-repair/img-repair-projects/repair-projects1.png",
        position: "left-0 top-[-4.69%] h-[64.45%]",
    },
    {
        id: 2,
        url: "./img/types-repair/img-repair-projects/repair-projects3.png",
        position: "left-0 top-[64.34%] h-[40.45%]",
    },
    {
        id: 3,
        url: "./img/types-repair/img-repair-projects/repair-projects2.png",
        position: "right-0 top-[-13.02%] h-[31.83%]",
    },
    {
        id: 4,
        url: "./img/types-repair/img-repair-projects/repair-projects4.png",
        position: "right-0 top-[23.07%] h-[72.36%]",
    }
];

let repairCurrentIndex = 0;

// ----------------------
// Desktop изображения
// ----------------------

const desktopRepairImages = document.querySelector('.desktop-repair-images');

if (desktopRepairImages) {
    desktopRepairImages.innerHTML = repairProjectImages.map(item => `
        <div class="images${item.id} group absolute w-[47.12%] overflow-hidden ${item.position}">
            <img src="${item.url}" alt="" class="block h-full w-full object-cover transition-transform duration-[600ms] group-hover:scale-105">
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
            class="images absolute inset-0 hidden h-full w-full object-cover [&.active]:block ${index === 0 ? 'active' : ''}"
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


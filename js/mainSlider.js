const images = [
    {
        url: "./img/project/rostov-admiral.png",
        alt: "ROSTOV-ON-DON, ADMIRAL",
        city: "Rostov-on-Don\n LCD admiral",
        apartment: "81 m2",
        repairTime: "3,5 months",
        repairCost: "Upon request"
    },
    {
        url: "./img/project/sochi.png",
        alt: "SOCHI THIEVES",
        city: "Sochi\n" + "Thieves",
        apartment: "105 m2",
        repairTime: "4 months",
        repairCost: "Upon request"
    },
    {
        url: "./img/project/rostov-patriotic.png",
        alt: "ROSTOV-ON-DON PATRIOTIC",
        city: "Rostov-on-Don\n" + "Patriotic",
        apartment: "93 m2",
        repairTime: "3 months",
        repairCost: "Upon request"
    }
];

let currentIndex = 0;

const titleImg = document.querySelector('#title-images');

if (titleImg) {
    titleImg.innerHTML = images.map((item, index) =>
        `<h1 class="cursor-pointer font-yeseva text-[14px] uppercase text-white opacity-30 [&.active]:text-gold [&.active]:underline [&.active]:decoration-gold [&.active]:underline-offset-[10px] [&.active]:opacity-100 ${index === 0 ? 'active' : ''}">${item.alt}</h1>`
    ).join('');
}

const circleImg = document.querySelector('#circles');
if (circleImg) {
    circleImg.innerHTML = images.map((item, index) =>
    `<div class="circle mx-[10px] block h-[10px] w-[10px] cursor-pointer rounded-full bg-white opacity-30 [&.active]:opacity-100 ${index === 0 ? 'active' : ''}"></div>`
    ).join('');
}

const sliderImg = document.querySelectorAll('.project-images');
if (sliderImg) {
    sliderImg.forEach(item => {
        item.innerHTML = images.map((item, index) =>
            `<img class="hidden aspect-[4/3] h-auto w-full [&.active]:block ${index === 0 ? 'active' : ''}" src="${item.url}" alt="">`
        ).join('');
    })
}

function updateContent(index) {
    const project = images[index];

    // Заголовки
    document.querySelectorAll('#title-images h1').forEach((h1, i) => {
        h1.classList.toggle('active', i === index);
    });

    // Кружки
    document.querySelectorAll('#circles .circle').forEach((circle, i) => {
        circle.classList.toggle('active', i === index);
    });

    // Какая галерея сейчас используется
    const gallery = window.innerWidth <= 768
        ? document.querySelector('.mobile-project-images')
        : document.querySelector('.desktop-project-images');

    // Только у неё меняем active
    gallery.querySelectorAll('img').forEach((img, i) => {
        img.classList.toggle('active', i === index);
    });

    // Статистика
    const statsContainer = document.querySelector('.grid-project-stats');

    if (statsContainer) {
        statsContainer.innerHTML = `
            <ul class="list-none leading-[161%]">
                <li class="font-yeseva text-[clamp(14px,2vw,18px)] uppercase text-gold">City:</li>
                <li class="h-8 max-w-[100px] text-[clamp(11px,2vw,13px)] max-md:leading-[136%] max-md:tracking-normal">${project.city}</li>
            </ul>
            <ul class="list-none leading-[161%]">
                <li class="font-yeseva text-[clamp(14px,2vw,18px)] uppercase text-gold">Apartment area:</li>
                <li class="h-8 max-w-[100px] text-[clamp(11px,2vw,13px)] max-md:leading-[136%] max-md:tracking-normal">${project.apartment}</li>
            </ul>
            <ul class="list-none leading-[161%]">
                <li class="font-yeseva text-[clamp(14px,2vw,18px)] uppercase text-gold">Repair time:</li>
                <li class="h-8 max-w-[100px] text-[clamp(11px,2vw,13px)] max-md:leading-[136%] max-md:tracking-normal">${project.repairTime}</li>
            </ul>
            <ul class="list-none leading-[161%]">
                <li class="font-yeseva text-[clamp(14px,2vw,18px)] uppercase text-gold">Repair Cost:</li>
                <li class="h-8 max-w-[100px] text-[clamp(11px,2vw,13px)] max-md:leading-[136%] max-md:tracking-normal">${project.repairCost}</li>
            </ul>
        `;
    }
}

// 4. Кнопки
document.querySelectorAll('.nextBtn')?.forEach(btn=> {
    btn.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % images.length;
        updateContent(currentIndex);
    });
})

document.querySelectorAll('.prevBtn')?.forEach(btn=> {
    btn.addEventListener('click', function () {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateContent(currentIndex);
    });
})

// 5. Клики по заголовкам и кружкам
document.querySelectorAll('#title-images h1').forEach((h1, index) => {
    h1.addEventListener('click', function() {
        currentIndex = index;
        updateContent(currentIndex);
    });
});

document.querySelectorAll('#circles .circle').forEach((circle, index) => {
    circle.addEventListener('click', function() {
        currentIndex = index;
        updateContent(currentIndex);
    });
});

// 6. Запуск
updateContent(0);

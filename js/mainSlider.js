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
        `<h1 class="${index === 0 ? 'active' : ''}">${item.alt}</h1>`
    ).join('');
}

const circleImg = document.querySelector('#circles');
if (circleImg) {
    circleImg.innerHTML = images.map((item, index) =>
    `<div class="circle ${index === 0 ? 'active' : ''}"></div>`
    ).join('');
}

const sliderImg = document.querySelectorAll('.project-images');
if (sliderImg) {
    sliderImg.forEach(item => {
        item.innerHTML = images.map((item, index) =>
            `<img class="${index === 0 ? 'active' : ''}" src="${item.url}" alt="">`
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

    // Изображения
    document.querySelectorAll('#project-images img').forEach((img, i) => {
        img.classList.toggle('active', i === index);
        if (i === index) {
            img.src = project.url;
            img.alt = project.alt;
        }
    });

    // Статистика
    const statsContainer = document.getElementById('grid-project-stats');

    if (statsContainer) {
        // Создаем полностью новую структуру
        statsContainer.innerHTML = `
            <ul>
                <li>City:</li>
                <li>${project.city}</li>
            </ul>
            <ul>
                <li>apartment area:</li>
                <li>${project.apartment}</li>
            </ul>
            <ul>
                <li>Repair time:</li>
                <li>${project.repairTime}</li>
            </ul>
            <ul>
                <li>Repair Cost:</li>
                <li>${project.repairCost}</li>
            </ul>
        `;
    }
}

// 4. Кнопки
document.getElementById('nextBtn')?.addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % images.length;
    updateContent(currentIndex);
});

document.getElementById('prevBtn')?.addEventListener('click', function() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateContent(currentIndex);
});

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

let repairProjectImages = [
    {
        id: 1,
        url: "./img/types-repair/img-repair-projects/repair-projects1.png",
    },
    {
        id: 2,
        url: "./img/types-repair/img-repair-projects/repair-projects2.png",
    },
    {
        id: 3,
        url: "./img/types-repair/img-repair-projects/repair-projects3.png",
    },
    {
        id: 4,
        url: "./img/types-repair/img-repair-projects/repair-projects4.png",
    }
];

const blockRepairImages = document.getElementById('repair-projects-obj');

if (blockRepairImages) {


    blockRepairImages.innerHTML = repairProjectImages.map(item => `
    <div class="images${item.id}">
        <img src="${item.url}" alt="">
    </div>`).join('');
}
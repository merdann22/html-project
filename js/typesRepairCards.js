const titles = [
    {
        url:"./img/types-repair/img-cards/types-repair-1.png",
        title: "Redecorating",
        description: "Dismantling of old coatings\n" +
            "Wallpapering\n" +
            "Painting walls and ceilings\n" +
            "Laying flooring\n" +
            "Replacing plumbing\n" +
            "Replacing sockets and switches\n" +
            "Replacing doors",
        price: 900,
    },
    {
        url:"./img/types-repair/img-cards/types-repair-2.png",
        title: "Overhaul",
        description: "Dismantling of old coatings\n" +
            "Wallpapering\n" +
            "Painting walls and ceilings\n" +
            "Laying flooring\n" +
            "Replacing plumbing\n" +
            "Replacing sockets and switches\n" +
            "Replacing doors",
        price: 1800,
    },
    {
        url:"./img/types-repair/img-cards/types-repair-3.png",
        title: "Designer Repair",
        description: "Dismantling of old coatings\n" +
            "Wallpapering\n" +
            "Painting walls and ceilings\n" +
            "Laying flooring\n" +
            "Replacing plumbing\n" +
            "Replacing sockets and switches\n" +
            "Replacing doors",
        price: 4000,
    }
]

const typesRepair = document.getElementById('types-repair-cards');

if (typesRepair) {
    typesRepair.innerHTML = titles.map((item) =>
        `<div class="repair-card">
                <div class="repair-card-image">
                    <img src="${item.url}" alt="">
                    <ul>
                        <li>${item.title}</li>
                        ${item.description.split('\n').map(line => `<li>${line}</li>`).join('')}
                    </ul>
                </div>
                <button>from ${item.price} rub/m2</button>
        </div>`).join("");
}
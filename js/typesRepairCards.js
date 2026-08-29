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

const typesRepair = document.querySelector('.types-repair-cards');

if (typesRepair) {
    typesRepair.innerHTML = titles.map((item) =>
        `<div class="relative m-auto flex w-full flex-col items-center">
                <div class="relative h-[390px] w-full">
                    <img src="${item.url}" alt="" class="h-full w-full object-cover">
                    <ul class="absolute box-content bottom-[-50%] left-1/2 flex w-[280px] -translate-x-1/2 list-disc flex-col gap-[10px] bg-white p-[25px] shadow-[10px_10px_20px_0_#00000008] max-md:left-0 max-md:w-[70%] max-md:translate-x-0">
                        <li class="mb-[5px] ml-0 list-none font-yeseva text-[21px] text-black">${item.title}</li>
                        ${item.description.split('\n').map((line, i, arr) => `<li class="ml-5 font-nunito text-[13px] text-muted${i === arr.length - 1 ? ' pb-[50px]' : ''}">${line}</li>`).join('')}
                    </ul>
                </div>
                <button class="absolute bottom-[-55%] left-[10%] cursor-pointer bg-gold px-10 py-5 font-yeseva text-[clamp(15px,2vw,18px)] uppercase text-white shadow-[5px_5px_10px_0_#E3B8734D] max-md:left-0 max-md:w-[70%]">from ${item.price} rub/m2</button>
        </div>`).join("");
}
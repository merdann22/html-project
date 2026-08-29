let allTitle = {
    title:'American classic\n' +
        'Empire\n' +
        'Classical\n' +
        'Loft\n' +
        'Minimalism\n' +
        'Provence\n' +
        'Romanticism\n' +
        'Scandinavian style\n' +
        'Mediterranean style\n' +
        'High tech\n' +
        'Eclecticism',
};

const list = document.querySelector('.repair-projects-titles');

if (list) {

    const activeIndex = 0;

    const titleClass = 'mb-[47px] max-w-[411px] break-words font-yeseva text-[clamp(22px,1.875vw,27px)] uppercase leading-[120%] text-gold ' +
        'max-[1200px]:mb-7 max-[1024px]:mb-5 max-md:mb-0 max-md:max-w-none max-md:text-center max-md:text-[22px] max-md:leading-[138.6%]';

    const itemClass = 'cursor-pointer border-b border-transparent font-nunito text-[20px] leading-[140%] text-white opacity-90 ' +
        'transition-[color,opacity,border-color] duration-300 hover:text-gold hover:opacity-100 ' +
        '[&.active]:border-b-gold [&.active]:text-gold [&.active]:opacity-100 ' +
        'max-[1200px]:text-[17px] max-[1024px]:text-[15px]';

    list.innerHTML = `
        <h1 class="${titleClass}">We realize your<br>wildest fantasies</h1>
        <ul class="mr-auto flex list-none flex-col items-start gap-5 max-[1200px]:gap-[14px] max-[1024px]:gap-3 max-md:hidden">
            ${allTitle.title.split('\n')
                            .map((list,index)=> 
                                `<li class="${itemClass} ${index === activeIndex ? 'active': ''}">${list}</li>`).join('')} 
        </ul>`;

    list.querySelectorAll('li').forEach(item => {

        item.addEventListener('click', function () {

            list.querySelectorAll('li').forEach(el => el.classList.remove('active'));

            item.classList.add('active');

        });

    });
}

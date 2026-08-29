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

    list.innerHTML = `
        <h1>We realize your<br>wildest fantasies</h1>
        <ul>
            ${allTitle.title.split('\n')
                            .map((list,index)=> 
                                `<li class="${index === activeIndex ? 'active': ''}">${list}</li>`).join('')} 
        </ul>`;

    list.querySelectorAll('li').forEach(item => {

        item.addEventListener('click', function () {

            list.querySelectorAll('li').forEach(el => el.classList.remove('active'));

            item.classList.add('active');

        });

    });
}

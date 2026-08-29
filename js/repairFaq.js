let faq = [
    {
        id: '01',
        description: 'Our specialist will arrive for measurements per day contact, or appoint a date convenient for you',
    },
    {
        id: '02',
        description: 'Free metering',
    },
    {
        id: '03',
      description: 'Free consultation',
    },
    {
        id: '04',
        description: 'Get a cost estimate and the timing of your future repairs',
    }
];

const repairFaq = document.getElementById('repair-faq');

if (repairFaq) {
    repairFaq.innerHTML = faq.map((item) =>
        `<ul class="flex list-none items-center">
            <li class="items-center rounded-full border-[5px] border-white bg-gold p-[10px] font-yeseva text-white">${item.id}</li>
            <li class="ml-[5px] w-1/2 font-nunito text-[14px]">${item.description}</li>
        </ul>`).join('');
}
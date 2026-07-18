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
        `<ul><li>${item.id}</li> <li>${item.description}</li></ul>`).join('');
}
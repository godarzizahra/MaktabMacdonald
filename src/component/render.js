import { data, images } from '../component/data.js';
import { attachEvents } from '../component/events.js';

export function renderProducts() {
  const container = document.getElementById('card_cuntiner');
  container.innerHTML = '';

  data.products.forEach((item) => {
    let imgSrc = '';
    if (item.title.includes('همبرگر')) imgSrc = images.burger;
    else if (item.title.includes('سیب زمینی')) imgSrc = images.fries;
    else if (item.title.includes('سالاد')) imgSrc = images.salad;
    else if (item.title.includes('نوشابه')) imgSrc = images.soda;

    const card = document.createElement('div');
    card.className =
      'card grid grid-cols-4 grid-rows-3 bg-white m-auto mt-5 max-h-[150px] w-[95%] h-[150px] gap-x-2.5 overflow-hidden rounded-2xl';
    card.innerHTML = `
      <div class="col-start-1 col-end-3 row-start-1 row-end-4 relative">
        <img class="object-cover w-full h-full" src="${imgSrc}" alt="${item.title}" />
      </div>
      <h3 class="col-start-3 col-end-5 row-start-1">${item.title}</h3>
      <p class="col-start-3 col-end-5 row-start-2 row-end-3">
        <span>تومان</span> <span class="price">${item.price}</span>
      </p>
      <div class="flex items-center gap-2 mt-2">
        <button class="minus bg-cyan-700 text-white w-6 h-6 rounded">-</button>
        <span class="counter text-gray-700">0</span>
        <button class="plus bg-cyan-700 text-white w-6 h-6 rounded">+</button>
      </div>
      <div class="col-start-4 col-end-5 row-start-3 row-end-4 ml-5 mr-auto">
        <span class="total">0</span><span> تومان</span>
      </div>
    `;
    container.appendChild(card);
  });

  attachEvents();
}

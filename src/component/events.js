import { updateCartTotal } from '../component/carts.js';

export function attachEvents() {
  document.querySelectorAll('.card').forEach((card) => {
    const price = +card.querySelector('.price').innerText;
    const counterEl = card.querySelector('.counter');
    const totalEl = card.querySelector('.total');
    let count = 0;

    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('plus')) {
        count++;
      } else if (e.target.classList.contains('minus') && count > 0) {
        count--;
      }

      counterEl.innerText = count;
      totalEl.innerText = count * price;

      updateCartTotal();
    });
  });
}

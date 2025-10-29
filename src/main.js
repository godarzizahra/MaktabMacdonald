import { renderProducts } from './component/render.js';
import { handleDiscount, handleOrder } from './component/carts.js';

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  handleDiscount();
  handleOrder();
});

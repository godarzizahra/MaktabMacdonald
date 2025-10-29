export function updateCartTotal() {
  const totals = document.querySelectorAll('.total');
  let sum = 0;
  totals.forEach((el) => (sum += +el.innerText));

  const serviceFee = Math.round(sum * 0.0009);

  const discountEl = document.getElementById('discount');
  const totalSumEl = document.getElementById('totalSum');
  const finalPriceEl = document.getElementById('finalPrice');

  totalSumEl.innerText = `${sum.toLocaleString()} تومان`;
  document.getElementById(
    'serviceFee'
  ).innerText = `${serviceFee.toLocaleString()} تومان`;

  const discountPercent = +discountEl.getAttribute('data-discount') || 0;
  const discountAmount = Math.round(sum * discountPercent);
  const finalPrice = sum + serviceFee - discountAmount;

  discountEl.innerText = `${discountAmount.toLocaleString()} تومان`;
  finalPriceEl.innerText = `${finalPrice.toLocaleString()} تومان`;
}

export function handleDiscount() {
  const btn = document.getElementById('discountBtn');
  const input = document.getElementById('discountInput');
  const discountEl = document.getElementById('discount');

  btn.addEventListener('click', () => {
    const code = input.value.trim().toLowerCase();
    let discountPercent = 0;

    if (code === 'gold') discountPercent = 0.2;
    else if (code === 'silver') discountPercent = 0.15;
    else if (code === 'bronze') discountPercent = 0.1;

    discountEl.setAttribute('data-discount', discountPercent);

    updateCartTotal();

    if (discountPercent > 0) {
      alert(`کد تخفیف "${code}" با موفقیت اعمال شد `);
    } else {
      alert('کد تخفیف وارد شده معتبر نیست ');
    }
  });
}

export function handleOrder() {
  const btn = document.getElementById('orderBtn');
  btn.addEventListener('click', () => {
    alert('سفارش شما با موفقیت ثبت شد ');
    location.reload();
  });
}

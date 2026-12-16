// Cart data: item name -> { price, quantity }
const cart = new Map();
const toast = bootstrap.Toast.getOrCreateInstance(document.getElementById('toast'));

// Show a short confirmation message
function notify(message) {
  document.getElementById('toastText').textContent = message;
  toast.show();
}

// Redraw the badge, the modal list and the total
function renderCart() {
  const list = document.getElementById('cartList');
  list.textContent = '';
  let count = 0;
  let total = 0;
  cart.forEach((item, name) => {
    const row = document.createElement('li');
    row.className = 'list-group-item d-flex justify-content-between';
    const label = document.createElement('span');
    label.textContent = name + ' x ' + item.quantity;
    const price = document.createElement('span');
    price.textContent = 'RM ' + (item.price * item.quantity).toFixed(2);
    row.append(label, price);
    list.append(row);
    count += item.quantity;
    total += item.price * item.quantity;
  });
  document.getElementById('count').textContent = count;
  document.getElementById('total').textContent = total.toFixed(2);
}

// Add to Cart buttons
document.querySelectorAll('.add').forEach(button => {
  button.addEventListener('click', () => {
    const { name, price } = button.dataset;
    const item = cart.get(name) || { price: Number(price), quantity: 0 };
    item.quantity += 1;
    cart.set(name, item);
    renderCart();
    notify(name + ' added to cart.');
  });
});

// Move the .active class to the clicked link and close the mobile menu
const menu = document.getElementById('menu');
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-link.active').classList.remove('active');
    link.classList.add('active');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// Contact form: confirm without reloading, so the cart is kept
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  event.target.reset();
  notify('Thank you, your message was received.');
});

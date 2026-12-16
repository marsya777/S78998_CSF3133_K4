// 1. Show the current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Close the mobile menu after a link or button is tapped
const menu = document.getElementById('menu');
menu.querySelectorAll('.nav-link, .btn').forEach(item => {
  item.addEventListener('click', () => {
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// 3. Highlight the nav link of the section on screen
const links = document.querySelectorAll('.nav-link');
function highlight() {
  let current = 'home';
  ['about', 'rooms', 'contact'].forEach(id => {
    if (document.getElementById(id).getBoundingClientRect().top <= 150) current = id;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = 'contact';
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', highlight);

// 4. "Book" buttons pre-select the room in the form
document.querySelectorAll('.book').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('room').value = button.dataset.room;
  });
});

// 5. Form validation and success alert
const form = document.getElementById('booking');
const success = document.getElementById('success');
const now = new Date();
now.setMinutes(now.getMinutes() - now.getTimezoneOffset()); // local date
document.getElementById('date').min = now.toISOString().slice(0, 10);

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    success.classList.add('d-none');
    return;
  }
  form.reset();
  form.classList.remove('was-validated');
  success.classList.remove('d-none');
  success.scrollIntoView({ block: 'center' });
});
form.addEventListener('input', () => success.classList.add('d-none'));

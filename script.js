function hubungiWA() {
  const nomor = '6281234567890';
  const pesan = 'Halo, saya ingin servis motor';
  const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
  window.open(url, '_blank');
}

// Animasi saat scroll
const elements = document.querySelectorAll('.fade-up, .fade-down');

function showOnScroll() {
  const triggerBottom = window.innerHeight * 0.8;

  elements.forEach((el) => {
    const boxTop = el.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', showOnScroll);
window.addEventListener('load', showOnScroll);

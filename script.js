/* Reviews slider (used on reviews.html if present) */
(function(){
  const reviews = document.querySelectorAll('.review');
  if (!reviews || reviews.length === 0) return;
  let idx = 0;
  function show(i){
    reviews.forEach((r, j)=> r.style.display = (j===i? 'block':'none'));
  }
  show(0);
  setInterval(()=>{
    idx = (idx + 1) % reviews.length;
    show(idx);
  }, 4500);
})();

/* Booking form handler (contact.html) */
document.addEventListener('DOMContentLoaded', ()=> {
  const form = document.getElementById('bookingForm');
  const waForm = document.getElementById('waForm');
  if (form) {
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = (document.getElementById('name')||{}).value || '';
      const phone = (document.getElementById('phone')||{}).value || '';
      const service = (document.getElementById('serviceSelect')||{}).value || '';
      const msg = (document.getElementById('msg')||{}).value || '';

      // open whatsapp with message
      const waText = `Hello Salah Enterprises, I want to book: ${service}\nName: ${name}\nPhone: ${phone}\n${msg}`;
      const waUrl = 'https://wa.me/918273460395?text=' + encodeURIComponent(waText);
      window.open(waUrl, '_blank');

      // fallback: open mailto
      const mailto = 'mailto:8273460395@dummy.example?subject=' + encodeURIComponent('Service Request: ' + service) + '&body=' + encodeURIComponent(waText);
      window.location.href = mailto;

      alert('Booking opened in WhatsApp / Mail client. We will contact you soon.');
      form.reset();
    });
  }

  if (waForm) {
    waForm.addEventListener('click', (e)=>{
      e.preventDefault();
      const waUrl = 'https://wa.me/918273460395?text=' + encodeURIComponent('Hello Salah Enterprises, I want to book a service.');
      window.open(waUrl, '_blank');
    });
  }

  // Hamburger toggle
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  if (hamburger) {
      hamburger.addEventListener('click', () => {
          navMenu.classList.toggle('active');
      });
  }
});

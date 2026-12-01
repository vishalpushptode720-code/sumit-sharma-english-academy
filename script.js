const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('enquiryForm').addEventListener('submit', function (event) {
  event.preventDefault();
  const student = document.getElementById('studentName').value.trim();
  const studentClass = document.getElementById('className').value;
  const phone = document.getElementById('parentPhone').value.trim();
  const branch = document.getElementById('branchName').value;

  if (!/^[0-9]{10}$/.test(phone)) {
    alert('कृपया 10 अंकों का सही मोबाइल नंबर भरें।');
    return;
  }

  const message = [
    'नमस्ते Sumit Sharma Sir English Academy,',
    'मुझे Admission की जानकारी चाहिए।',
    '',
    'विद्यार्थी का नाम: ' + student,
    'कक्षा: ' + studentClass,
    'अभिभावक का मोबाइल: ' + phone,
    'नजदीकी शाखा: ' + branch
  ].join('\n');

  const whatsappUrl = 'https://wa.me/919343357326?text=' + encodeURIComponent(message);
  window.open(whatsappUrl, '_blank', 'noopener');
});
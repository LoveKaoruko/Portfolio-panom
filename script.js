/* =====================================================================
   script.js — สคริปต์ JavaScript สำหรับเว็บไซต์ Portfolio (พนม ไทยใหญ่ · IT101)
   วิธีใช้งานแบบแยกไฟล์:
   1. วางไฟล์นี้ไว้โฟลเดอร์เดียวกับไฟล์ index.html / portfolio.html และ style.css
   2. แทนที่แท็ก <script>...</script> ท้ายไฟล์ HTML ก่อนปิด </body> ด้วย:
      <script src="script.js"></script>
===================================================================== */

/* =====================================================================
   JavaScript สำหรับ Interaction พื้นฐาน
   (เมนูมือถือ, Active Nav Link, Filter ผลงาน, Modal และฟอร์มติดต่อ)
===================================================================== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const linkItems = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');

// 1) เปิด/ปิดเมนูบนมือถือ
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

linkItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// 2) เพิ่มเงาให้ Navbar และไฮไลต์เมนูปัจจุบันขณะเลื่อนหน้าจอ
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 12);

  let currentId = '';
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      currentId = section.getAttribute('id');
    }
  });

  linkItems.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}, { passive: true });

// 3) ฟังก์ชันแจ้งเตือน Toast
const toast = document.getElementById('toast');
let toastTimer = null;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// 4) ปุ่มดาวน์โหลด CV (ตัวอย่าง — เปลี่ยนเป็นไฟล์ CV.pdf จริงของคุณได้)
document.getElementById('downloadCvBtn').addEventListener('click', () => {
  showToast('คุณสามารถเปลี่ยนปุ่มนี้ให้ชี้ไปยังไฟล์ CV.pdf จริงของคุณได้ทันที');
});

// 5) ตัวกรองหมวดหมู่ผลงาน
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

// 6) Modal แสดงรายละเอียดผลงาน
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalImg = document.getElementById('modalImg');
const modalMeta = document.getElementById('modalMeta');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTags = document.getElementById('modalTags');

function openProjectModal(card) {
  const img = card.querySelector('.project-thumb img');
  modalImg.src = img ? img.src : '';
  modalImg.alt = img ? img.alt : '';
  modalMeta.textContent = card.dataset.type || '';
  modalTitle.textContent = card.dataset.title || '';
  modalDesc.textContent = card.dataset.detail || '';
  modalTags.innerHTML = card.querySelector('.project-tags').innerHTML;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

projectCards.forEach((card) => {
  card.addEventListener('click', () => openProjectModal(card));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProjectModal(card);
    }
  });
});

modalClose.addEventListener('click', closeProjectModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) {
    closeProjectModal();
  }
});

// 7) ตรวจสอบและจำลองการส่งฟอร์มติดต่อ
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailValid || !message) {
    formStatus.className = 'form-status error';
    formStatus.textContent = 'กรุณากรอกชื่อ อีเมลที่ถูกต้อง และข้อความให้ครบถ้วนครับ/ค่ะ';
    return;
  }

  formStatus.className = 'form-status success';
  formStatus.textContent = `ขอบคุณคุณ ${name} ส่งข้อความเรียบร้อยแล้ว (ตัวอย่าง UI — เชื่อม Formspree/EmailJS เพื่อรับข้อความจริง)`;
  contactForm.reset();
  showToast('ส่งข้อความตัวอย่างสำเร็จ');
});
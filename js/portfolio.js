// === NAVIGATION ===
const pages = {
    home: document.getElementById('home'),
    about: document.getElementById('about'),
    education: document.getElementById('education'),
    experience: document.getElementById('experience'),
    project: document.getElementById('project'),
    contact: document.getElementById('contact')
};
function showPage(page) {
    for (const key in pages) {
        pages[key].classList.remove('show');
    }
    pages[page].classList.add('show');
    window.scrollTo(0, 0);
    setTimeout(triggerSlideIn, 100); // Re-trigger animation
}

// Navbar events
document.getElementById('nav-home').onclick = () => showPage('home');
document.getElementById('nav-about').onclick = () => showPage('about');
document.getElementById('nav-experience').onclick = () => showPage('experience');
document.getElementById('nav-project').onclick = () => showPage('project');
document.getElementById('nav-contact').onclick = () => showPage('contact');

// Back home buttons
document.getElementById('btn-back-home1').onclick = () => showPage('home');
document.getElementById('btn-back-home2').onclick = () => showPage('home');

// About Education button
document.getElementById('btn-education').onclick = () => showPage('education');

// === SCROLL ANIMATION ===
function triggerSlideIn() {
    document.querySelectorAll('.page.show .slide-in').forEach(el => {
        el.classList.remove('visible');
    });
    setTimeout(() => {
        document.querySelectorAll('.page.show .slide-in').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), 200 + i * 100);
        });
    }, 100);
}
// Initial animation
triggerSlideIn();

// Re-trigger on page change
document.querySelectorAll('nav ul li a, button').forEach(el => {
    el.addEventListener('click', triggerSlideIn);
});

// Animate on scroll
window.addEventListener('scroll', () => {
    document.querySelectorAll('.page.show .slide-in').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
});

// === CONTACT LINK HANDLER ===
// EDIT HERE: Masukkan tautan sosial media kamu pada bagian ini
const contactLinks = {
    instagram: 'https://instagram.com/azizah_dza.k', // <-- Ganti dengan link Instagram kamu
    whatsapp: 'https://wa.me/628xxxxxxxxx',     // <-- Ganti dengan link Whatsapp kamu
    email: 'mailto:azizahkhairiyah651@gmail.com'          // <-- Ganti dengan email kamu
};
document.getElementById('instagram').onclick = () => window.open(contactLinks.instagram, '_blank');
document.getElementById('whatsapp').onclick = () => window.open(contactLinks.whatsapp, '_blank');
document.getElementById('email').onclick = () => window.open(contactLinks.email, '_blank');

// === CATATAN EDIT FOTO ===
// Untuk mengganti foto profil di halaman Home dan About Me:
// - Ganti src pada <img id="profile-photo"> dan <img id="about-photo"> dengan nama file foto kamu.

// Untuk mengganti gambar project di halaman My Project:
// - Ganti src pada <img class="project-photo"> di setiap .project-card dengan gambar project kamu.

// Untuk mengganti tautan Instagram, Whatsapp, dan Email:
// - Edit bagian contactLinks di atas dengan tautan kamu sendiri.
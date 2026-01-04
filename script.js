// == تهيئة مكتبة الحركة (AOS) ==
AOS.init({
    once: true, // الحركة تحدث مرة واحدة فقط عند التمرير
    offset: 100 // بدء الحركة قبل وصول العنصر للشاشة بـ 100px
});

// == شاشة التحميل (Loading Screen) ==
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    // تأخير بسيط للتأكد من تحميل كل شيء ولعرض الشاشة الجميلة
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        // إزالة عنصر التحميل من الـ DOM بعد انتهاء التلاشي
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
    }, 1000); // يمكنك زيادة هذا الرقم لزيادة مدة عرض شاشة التحميل
});

// == المؤشر المخصص (Custom Cursor) ==
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-dot-outline');
const hoverElements = document.querySelectorAll('.cursor-hover, a, button, .skill-tag');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // النقطة تتبع الماوس مباشرة
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // الدائرة الخارجية تتبع بتأخير بسيط (حركة ناعمة)
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// إضافة تأثير عند المرور فوق العناصر القابلة للنقر
hoverElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursorOutline.classList.add('hovered');
    });
    element.addEventListener('mouseleave', () => {
        cursorOutline.classList.remove('hovered');
    });
});

// == تبديل الوضع (Dark/Light Mode) ==
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggleBtn.querySelector('i');

// التحقق من التفضيل المحفوظ أو تفضيل النظام
const currentTheme = localStorage.getItem('theme');
const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

if (currentTheme === 'light' || (!currentTheme && systemPrefersLight)) {
    body.classList.add('light-mode');
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
}

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    if (body.classList.contains('light-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('theme', 'dark');
    }
});

// == القائمة الجانبية للموبايل (Hamburger Menu) ==
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links li a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
}));
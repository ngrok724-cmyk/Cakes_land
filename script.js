document.querySelectorAll('.box-foods').forEach(slider => {

    let isDown = false;
    let startX;
    let scrollLeft;
        
    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.style.cursor = 'grabbing';
        slider.style.scrollBehavior = 'auto'; // غیرفعال کردن موقت انیمیشن برای روانی حرکت ماوس
        
        // اصلاح محاسبات برای جهت RTL
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.style.cursor = 'auto';
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.style.cursor = 'auto';
        slider.style.scrollBehavior = 'smooth'; // بازگشت به حالت نرم بعد از رها کردن
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; // سرعت حرکت (عدد 2 را می‌توانید کم و زیاد کنید)
        
        // اعمال حرکت (بدون فریز شدن در هر دو جهت)
        slider.scrollLeft = scrollLeft - walk;
    });
});


function startFooterSlider() {
    const images = document.querySelectorAll('.slide-img');
    let currentIndex = 0;
    // اگر عکسی وجود نداشت تابع متوقف شود
    if (images.length === 0) return;
    setInterval(() => {
        // حذف کلاس active از عکس فعلی
        images[currentIndex].classList.remove('active');
    
        // محاسبه ایندکس عکس بعدی (حلقه بی‌نهایت)
        currentIndex = (currentIndex + 1) % images.length;
    
        // اضافه کردن کلاس active به عکس جدید
        images[currentIndex].classList.add('active');
    }, 2000); // هر 2000 میلی‌ثانیه (2 ثانیه)
}
document.addEventListener('DOMContentLoaded', startFooterSlider);

// پشتیبانی
// تعریف یک متغیر برای جلوگیری از کلیک‌های همزمان

let isProcessingClick = false;

// ====== انیمیشن زیپی کارت‌ها هنگام اسکرول ======
function initScrollReveal() {
    const cards = document.querySelectorAll('.box-food');
    if (!cards.length) return;
    let lastScrollY = window.scrollY;
    let scrollDirection = 'down';
    let ticking = false;
    // تشخیص جهت اسکرول، سبک و بدون فشار به مرورگر
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const currentY = window.scrollY;
                scrollDirection = currentY > lastScrollY ? 'down' : 'up';
                lastScrollY = currentY;
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const el = entry.target;
            if (entry.isIntersecting) {
                // بسته به جهت اسکرول، از بالا یا پایین ظاهر شود
                el.classList.toggle('reveal-top', scrollDirection === 'up');
                requestAnimationFrame(() => {
                    el.classList.add('visible');
                });
            } else {
                // وقتی از دید خارج شد ریست کن تا دفعه بعد دوباره انیمیت شود (افکت زیپ تکرارشونده)
                el.classList.remove('visible');
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.2
    });
    cards.forEach(card => observer.observe(card));
}
document.addEventListener('DOMContentLoaded', initScrollReveal);

document.addEventListener('DOMContentLoaded', () => {
    // انتخاب تمام دکمه‌های تماس (حتی اگر چندتا باشند)
    const contactLinks = document.querySelectorAll('.contact-link, .contact');

    contactLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // اگر در حال پردازش کلیک قبلی هستیم، بقیه را نادیده بگیر
            if (isProcessingClick) {
                e.preventDefault();
                return;
            }
        
            e.preventDefault();
            e.stopImmediatePropagation();
            isProcessingClick = true; // قفل کردن
        
            const smsLink = 'sms:09203235606';
            const rubikaLink = 'https://rubika.ir/GuardEx';
        
            // تشخیص موبایل
            const isMobile = /Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent);
        
            setTimeout(() => {
                if (isMobile) {
                    window.location.href = smsLink;
                } else {
                    window.open(rubikaLink, '_blank');
                }
                // بعد از انجام کار، قفل را باز کن
                setTimeout(() => { isProcessingClick = false; }, 1000);
            }, 1200);
        }, true);
    });
});
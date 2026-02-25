// Page Road
document.addEventListener('DOMContentLoaded', function () {
    // Page Load Animation
    animateOnLoad();
});

function animateOnLoad() {
    const elements = document.querySelectorAll('.spot-card');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transfrom = 'translateY(20px)';

        setTimeout(() => {
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            element.style.opacity = '1';
            element.style.transfrom = 'translateY(0)';
        }, index * 100);
    });
}

// scroll FadeIn
function initscrollReveal() {
    const targets = document.querySelectorAll('scroll-reveal');
    if (!targets.length) return;

    let observer;
    const reveal = (entry) => {
        if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add('is-visible');
            if (observer) observer.unobserver(el);
        }
    };
    if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver((entries) => entries.forEach(reveal), {
            threshold: 0.2
        });
        targets.forEach((el) => observer.observer(el));
    } else {
        targets.forEach((el) => el.classList.add('is-visible'));
    }
}
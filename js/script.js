document.addEventListener('DOMContentLoaded', function () {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.nav-dot');
    const prevArrow = document.querySelector('.arrow-prev');
    const nextArrow = document.querySelector('.arrow-next');
    let currentSlide = 0;
    let autoSlideInterval;

    // Функция для переключения слайдов
    function goToSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;

        slider.style.transform = `translateX(-${index * 25}%)`;

        // Обновляем активную точку
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');

        currentSlide = index;

        // Перезапускаем автоматическое перелистывание
        restartAutoSlide();
    }

    // Функция для автоматического перелистывания
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 5000);
    }

    // Функция для перезапуска автоматического перелистывания
    function restartAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    // Обработчики для стрелок
    prevArrow.addEventListener('click', () => goToSlide(currentSlide - 1));
    nextArrow.addEventListener('click', () => goToSlide(currentSlide + 1));

    // Обработчики для точек навигации
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });

    // Обработчики для клавиатуры
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
        if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    });

    // Запускаем автоматическое перелистывание
    startAutoSlide();

    // Останавливаем автоматическое перелистывание при наведении мыши на слайдер
    slider.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
    });

    // Возобновляем автоматическое перелистывание, когда мышь убирают
    slider.addEventListener('mouseleave', () => {
        startAutoSlide();
    });

    // Добавляем обработчики для свайпов (для мобильных устройств)
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    });

    slider.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const minSwipeDistance = 50;
        const distance = touchStartX - touchEndX;

        if (Math.abs(distance) < minSwipeDistance) return;

        if (distance > 0) {
            goToSlide(currentSlide + 1); // Свайп влево
        } else {
            goToSlide(currentSlide - 1); // Свайп вправо
        }
    }
});

document.addEventListener('DOMContentLoaded', function () {
    const cards = document.querySelectorAll('.service-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function () {
            this.style.zIndex = '1';
        });
    });

    // Анимация появления карточек при загрузке
    setTimeout(() => {
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }, 500);
});

document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.contact-form');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Простая проверка заполнения полей
        const inputs = form.querySelectorAll('input[required], select[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#ff4757';
                isValid = false;
            } else {
                input.style.borderColor = '';
            }
        });

        if (isValid) {
            // Здесь код для отправки формы
            alert('Форма успешно отправлена! Мы свяжемся с вами в ближайшее время.');
            form.reset();
        }
    });

    // Убираем ошибку при начале ввода
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function () {
            this.style.borderColor = '';
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const partnerCards = document.querySelectorAll('.partner-card');

    partnerCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function () {
            this.style.zIndex = '1';
        });
    });

    // Анимация появления элементов при загрузке
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    // Наблюдаем за карточками партнеров
    document.querySelectorAll('.partner-card, .stat-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function () {
            // Закрываем все открытые элементы
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = '0';
                }
            });

            // Переключаем текущий элемент
            item.classList.toggle('active');
            const answer = item.querySelector('.faq-answer');

            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0';
            }
        });
    });

    // Автоматическое открытие первого элемента
    faqItems[0].classList.add('active');
    faqItems[0].querySelector('.faq-answer').style.maxHeight =
        faqItems[0].querySelector('.faq-answer').scrollHeight + 'px';

    // Анимация появления элементов при загрузке
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    // Наблюдаем за элементами FAQ
    document.querySelectorAll('.faq-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const backToTop = document.getElementById('backToTop');

    // Показать/скрыть кнопку "Наверх"
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // Плавная прокрутка наверх
    backToTop.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Анимация появления элементов при загрузке
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    // Наблюдаем за элементами подвала
    document.querySelectorAll('.footer-column, .footer-newsletter').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
});
document.addEventListener('DOMContentLoaded', function () {
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    // Эффект при прокрутке
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Активный пункт меню при прокрутке
        const sections = document.querySelectorAll('.section');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Мобильное меню
    mobileToggle.addEventListener('click', function () {
        this.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Закрытие мобильного меню при клике на ссылку
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function () {
            mobileToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Плавная прокрутка
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Инициализация
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    }
});
let scrollUp = () => {
    let scrollUpBtn = document.getElementById('scroll-up');
    let footer = document.querySelector('footer');

    if (window.scrollY >= 350) {
        scrollUpBtn.classList.add('show-scroll-btn');
    } else {
        scrollUpBtn.classList.remove('show-scroll-btn');
    }

    if (footer) {
        let footerRect = footer.getBoundingClientRect();
        let windowHeight = window.innerHeight;

        if (footerRect.top < windowHeight) {
            scrollUpBtn.classList.add('near-footer');
        } else {
            scrollUpBtn.classList.remove('near-footer');
        }
    }
}

window.addEventListener('scroll', scrollUp);


document.addEventListener('DOMContentLoaded', function () {
    const scrollUpBtn = document.getElementById('scroll-up');

    if (scrollUpBtn) {
        scrollUpBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


});



document.addEventListener('DOMContentLoaded', function () {
    const dropdowns = document.querySelectorAll('.dropdown');
    const burgerToggle = document.getElementById('burger-toggle');

    dropdowns.forEach(dropdown => {
        const dropdownLink = dropdown.querySelector('a');
        const arrowIcon = dropdownLink.querySelector('i');

        if (arrowIcon) {
            arrowIcon.addEventListener('click', (e) => {
                if (window.innerWidth <= 850) {
                    e.preventDefault();
                    e.stopPropagation();

                    dropdowns.forEach(other => {
                        if (other !== dropdown) {
                            other.classList.remove('active');
                        }
                    });

                    dropdown.classList.toggle('active');
                }
            });
        }

        dropdownLink.addEventListener('click', (e) => {
            if (window.innerWidth <= 850) {

                if (burgerToggle) {
                    burgerToggle.checked = false;
                }
                document.body.style.overflow = '';
            }
        });
    });

    const dropdownMenuLinks = document.querySelectorAll('.dropdown-menu a');

    dropdownMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 850) {

                if (burgerToggle) {
                    burgerToggle.checked = false;
                }
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove('active');
                });
                document.body.style.overflow = '';
            }
        });
    });

    const simpleLinks = document.querySelectorAll('.nav-list > a:not(.dropdown a)');

    simpleLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 850) {
                if (burgerToggle) {
                    burgerToggle.checked = false;
                }
                document.body.style.overflow = '';
            }
        });
    });

    if (burgerToggle) {
        burgerToggle.addEventListener('change', () => {
            if (!burgerToggle.checked) {
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove('active');
                });
                document.body.style.overflow = '';
            } else {

                document.body.style.overflow = 'hidden';
            }
        });
    }

    window.addEventListener('resize', () => {
        if (window.innerWidth > 850) {
            dropdowns.forEach(dropdown => dropdown.classList.remove('active'));
            document.body.style.overflow = '';
        }
    });
});



document.addEventListener('DOMContentLoaded', function () {

    const sliders = document.querySelectorAll('.slider');

    sliders.forEach((slider, sliderIndex) => {
        const track = slider.querySelector('.slider-track');
        const slides = slider.querySelectorAll('.slider-img');
        const prevBtn = slider.querySelector('.prev');
        const nextBtn = slider.querySelector('.next');
        const indicators = slider.querySelectorAll('.indicator');

        if (!track || slides.length === 0 || !prevBtn || !nextBtn) {
            return;
        }

        let currentSlide = 0;
        const totalSlides = slides.length;

        function getSlideWidth() {
            return slides[0].offsetWidth;
        }

        function goToSlide(slideNumber) {
            const slideWidth = getSlideWidth();
            track.style.transform = `translateX(-${slideWidth * slideNumber}px)`;
            currentSlide = slideNumber;
            updateActiveStates();
        }

        function updateActiveStates() {
            indicators.forEach(ind => ind.classList.remove('active'));
            if (indicators[currentSlide]) {
                indicators[currentSlide].classList.add('active');
            }
        }

        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentSlide <= 0) {
                goToSlide(totalSlides - 1);
            } else {
                goToSlide(currentSlide - 1);
            }
        });

        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentSlide >= totalSlides - 1) {
                goToSlide(0);
            } else {
                goToSlide(currentSlide + 1);
            }
        });

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                goToSlide(index);
            });
        });

        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                goToSlide(currentSlide);
            }, 100);
        });

        const lightboxImages = Array.from(slides).map(slide => slide.querySelector('img'));

        slides.forEach((slide, index) => {
            slide.addEventListener('click', () => {
                openLightbox(index, lightboxImages);
            });
        });
    });

    const lightbox = document.getElementById('lightbox');

    if (!lightbox) {
        return;
    }

    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const lightboxPrev = lightbox.querySelector('.lightbox-prev');
    const lightboxNext = lightbox.querySelector('.lightbox-next');
    let lightboxImages = [];
    let lightboxIndex = 0;

    window.openLightbox = function (index, images) {
        lightboxImages = images;
        lightboxIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function updateLightboxImage() {
        if (lightboxImages[lightboxIndex]) {
            lightboxImg.src = lightboxImages[lightboxIndex].src;
            lightboxImg.alt = lightboxImages[lightboxIndex].alt;
        }
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => {
            lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
            updateLightboxImage();
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => {
            lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
            updateLightboxImage();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'ArrowLeft') {
            lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
            updateLightboxImage();
        } else if (e.key === 'ArrowRight') {
            lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
            updateLightboxImage();
        } else if (e.key === 'Escape') {
            closeLightbox();
        }
    });
});


function ValidateAndSubmit() {

    let per1 = false, per2 = false, per3 = false;

    function ValidName() {
        let Name = document.forms["feedbackForm"].username.value;
        let nameError = document.getElementById('username-error');
        let nameInput = document.getElementById('username');

        if (Name.trim() == "" || Name.trim().length < 5) {
            nameError.textContent = "Поле обов'язкове. Мінімум 5 символів";
            nameError.style.display = 'block';
            nameInput.classList.add('error');
            per1 = false;
        } else {
            nameError.style.display = 'none';
            nameInput.classList.remove('error');
            per1 = true;
        }
    }

    function ValidMail() {
        let Mail = document.forms["feedbackForm"].email.value;
        let emailError = document.getElementById('email-error');
        let emailInput = document.getElementById('email');
        let adr = /[0-9a-z_]+@[0-9a-z_]+\.[a-z]{2,5}/i;
        let per = adr.test(Mail);

        if (per == true) {
            emailError.style.display = 'none';
            emailInput.classList.remove('error');
            per2 = true;
        } else {
            emailError.textContent = "Невірний формат email (приклад: example@mail.com)";
            emailError.style.display = 'block';
            emailInput.classList.add('error');
            per2 = false;
        }
    }

    function ValidComment() {
        let Comment = document.forms["feedbackForm"].comment.value;
        let commentError = document.getElementById('comment-error');
        let commentInput = document.getElementById('comment');

        if (Comment.trim() == "" || Comment.trim().length < 10) {
            commentError.textContent = "Поле обов'язкове. Мінімум 10 символів";
            commentError.style.display = 'block';
            commentInput.classList.add('error');
            per3 = false;
        } else {
            commentError.style.display = 'none';
            commentInput.classList.remove('error');
            per3 = true;
        }
    }

    ValidName();
    ValidMail();
    ValidComment();

    if (per1 == true && per2 == true && per3 == true) {
        document.getElementById('feedbackForm').submit();
    } else {
        let messageDiv = document.getElementById('form-message');
        messageDiv.className = 'form-message error';
        messageDiv.textContent = 'Виправте помилки у формі!';
        messageDiv.style.display = 'block';

        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 3000);
    }
}


window.addEventListener('load', function () {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('status');

    if (status === 'success') {
        let messageDiv = document.getElementById('form-message');
        messageDiv.className = 'form-message success';
        messageDiv.innerHTML = ' Дякуємо, ваш фідбек було відправлено!';
        messageDiv.style.display = 'block';

        window.history.replaceState({}, document.title, window.location.pathname);

        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }

    if (status === 'error') {
        let messageDiv = document.getElementById('form-message');
        messageDiv.className = 'form-message error';
        messageDiv.innerHTML = 'Виникла помилка. Спробуйте ще раз';
        messageDiv.style.display = 'block';

        window.history.replaceState({}, document.title, window.location.pathname);
    }
});
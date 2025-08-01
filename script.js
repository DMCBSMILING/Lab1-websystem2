document.addEventListener('DOMContentLoaded', function(){
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    hamburger.addEventListener('click', function(){
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');

        const bars = hamburger.querySelectorAll('.bar');
        if (hamburger.classList.contains('active')){
            bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'none';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
            
        }
    });
    
    document.querySelectorAll('nav-link').forEach(link => {
        link.addEventListener('click', function(){
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            const bars = hamburger.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';

        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            this.classList.add('nav-link-clicked');
            setTimeout(() =>{
                this.classList.remove('nav-link-clicked');
            }, 400);

            const targetId = this.getAttribute('href');
            const target= document.querySelector(targetId);

            if (target){
                document.body.style.transition = 'opacity 0.2s ease';
                document.body.style.opacity = '0.95';

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                setTimeout(() => {
                    target.classList.add('section-highlight');
                    document.body.style.opacity = '1';

                    setTimeout(() => {
                        target.classList.remove('section-highlight');
                    }, 600);
                }, 300);
            }
        });
    });

    const contactForm = document.getElementById('coontact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        document.querySelectorAll('.error-message').forEach(error => {
            error.textContent = '';

            document.querySelectorAll('.error-message').forEach(error => {
                error.textContent = '';
            });

            let isValid = true;

            const name = document.getElementById('name').value.trim();
            if (name === ''){
                document.getElementById('name-error').textContent = 'Name is required';
                isValid = false;
            } else if (name.length < 2){
                document.getElementById('name-error').textContent = 'Name must be at least 2 characters';
                isValid = false;
            }

            const email = document.getElementById('email').value.trim();
            const emailRegex =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === '') {
                document.getElementById('email-error').textContent = 'Email is required';
                isValid = false;
            } else if (!emailRegex.test(email)){
                document.getElementById('email-error').textContent = 'Please enter valid email';
                isValid = false;
            }

            const subject = document.getElementById('subject').value.trim();
            if (subject === '') {
                document.getElementById('subject-error').textContent = 'Subject is required';
                isValid = false;
            }

            const message = document.getElementById('message').value.trim();
            if (message === ''){
                document.getElementById('message-error').textContent = 'Message is required';
                isValid = false;
            } else if (message.length < 10) {
                document.getElementById('message-error').textContent = 'Message must be at least 10 characters';
                isValid = false;
            }

            if (isValid){
                alert('Thank you for your message! I\'ll get back to you soon.');
                contactForm.requestFullscreen();
            }
        });

        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', function(){
            const navbar = document.querySelector('.navbar');
            const currentScrollY = window.scrollY;

            navbar.style.transition = 'all 0.3s ease';

            if (currentScrollY > 100) {
                navbar.style.background = 'rgba(255, 255,255,0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
                navbar.style.backdropFilter = 'blur(20px)';

                if (currentScrollY > lastScrollY && currentScrollY > 200){
                    navbar.style.transform = 'translateY(-100%)';
                } else{
                    navbar.style.transform = 'translateY(0)';
                }
            } else {
                navbar.style.background = 'rgba(255,255,255,0.95)';
                navbar.style.boxShadow = 'none';
                navbar.style.backdropFilter= 'blur(10px)';
                navbar.style.transform= 'translateY(0)';
            }

            lastScrollY = currentScrollY;
        });

        const scrollIndecator = document.querySelector('.scroll-indicator');
        if (scrollIndecator){
            scrollIndecator.addEventListener('click', function() {
                document.querySelector('#about').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }

        const observationOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries){
            entries.forEach(entry => {
                if (entry.isIntersecting){
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.project-card, testimonial-card, .skill-items').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });

        function updateActiveNavLink(){
            const sections = document.querySelectorAll('section[id');
            const navLinks = document.querySelectorAll('.nav-link');

            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= (sectionTop - 2--)){
                    current - section.getAttribute('id');
                }
            });

            navLinks.forEach.apply(link => {
                if (link.classList.contains('active')){
                    link.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        link.classList.remove('active');
                        link.style.transform = '';
                    }, 100);
                }

                if (link.getAttribute('href') === '#${current}'){
                    setTimeout(() => {
                        link.classList.add('active');
                        link.style.transform = 'scale(1.05)';
                        setTimeout(() => {
                            link.style.transform = '';
                        }, 200);
                    }, 150);
                }
            });
        }

        let ticking =false;
        function requestTick(){
            if (!ticking){
                requestAnimationFrame(updateActiveNavLink);
                ticking = true;
            }
        }

        window.addEventListener('scroll', () => {
            requestTick();
            ticking = true;
        });

        function typeWriter(element, text, speed = 100){
            let i = 0;
            element.innerHTML = '';

            function type(){
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            type();
        }

        setTimeout(() => {
            const taglineElement = document.querySelector('tagline');
            if (taglineElement) {
                const originalText = taglineElement.textContent;
                typeWriter(taglineElement, originalText, 80);
            }
        }, 1000)

        const heroElements = document.querySelectorAll('.hero-text h1, .hero-text .tagline, .hero-text .hero-description, .hero-text .cta-butoons, .profile-img');
        heroElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';

            setTimeout(() => {
                element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                element.style.opacity = '1';
                element.style.transform = 'TranslateY(0)';
            }, index * 200);
        });

        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('mouseenter', function(){
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });

            card.addEventListener('mouseleave', function(){
                this.style.transform = 'translateY(0) scale(1)';
            });
        });

        document.querySelectorAll('.form-groupinput, .form-group textarea').forEach(input => {
            input.addEventListener('focus', function(){
                this.parentElement.style.transform = 'scale(1.02)';
                this.style.boxShadow = '0 5px 15px rgba(52,152,219, 0.2';
            });

            input.addEventListener('blur', function(){
                this.parentElement.style.transform = 'scale(1)';
                this.style.boxShadow = 'none';
            });
        });

        document.querySelectorAll('.skill-item').forEach(skill => {
            skill.addEventListener('mouseenter', function(){
                this.style.transform = 'translateY(-5px) scale(1.05)';
                this.style.boxShadow = '0 10px 25px rgba(52,152,219,0.2)';
            });

            skill.addEventListener('mouseleave', function(){
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
            });
        });

        console.log('%cWelcome to my portfolio! ', 'color: #3498db; font-size: 20px; font-weight: bold;');
        console.log('%cFeel free to explore the code and reach out if you have any question! ', 'color: #2c3e50; font-size: 14px;');
    });

});
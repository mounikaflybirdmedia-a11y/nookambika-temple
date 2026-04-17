document.addEventListener('DOMContentLoaded', () => {
    // 1. Header Scroll Effect
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.querySelector('i').classList.remove('fa-times');
                hamburger.querySelector('i').classList.add('fa-bars');
            });
        });
    }

    // 3. Active Link on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').substring(1) === current) {
                item.classList.add('active');
            }
        });
    });

    // 4. Gallery Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                    setTimeout(() => { item.style.opacity = '1'; }, 50);
                } else {
                    if (item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                        setTimeout(() => { item.style.opacity = '1'; }, 50);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => { item.style.display = 'none'; }, 300);
                    }
                }
            });
        });
    });
    // Custom Image Uploader Logic
    const savedHeroImg = localStorage.getItem('userHeroImg');
    if(savedHeroImg) {
        document.querySelector('.hero-bg').src = savedHeroImg;
        // Also update any gallery items using hero images
        document.querySelectorAll('.gallery-item.festivals img').forEach(img => {
            img.src = savedHeroImg;
        });
        document.getElementById('imageUploaderPanel').style.display = 'none';
    }

    const heroFileInput = document.getElementById('heroFileInput');
    if(heroFileInput) {
        heroFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const dataUrl = event.target.result;
                    try {
                        localStorage.setItem('userHeroImg', dataUrl);
                        document.querySelector('.hero-bg').src = dataUrl;
                        document.querySelectorAll('.gallery-item.festivals img').forEach(img => {
                            if(img.alt === "Ammavaru Alankaram") img.src = dataUrl;
                        });
                        alert('Wonderful! Your image of Ammavaru is now saved and set as the permanent background!');
                        document.getElementById('imageUploaderPanel').style.display = 'none';
                    } catch(e) {
                        alert("Image is too large to save to browser storage, but it will be displayed for this session!");
                        document.querySelector('.hero-bg').src = dataUrl;
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }
});

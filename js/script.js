// Global Javascript for CareerConnect

document.addEventListener('DOMContentLoaded', function() {
    // 1. Sticky Navbar on Scroll
    var navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 30) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 2. Mobile Menu Toggle
    var hamburger = document.querySelector('.hamburger');
    var navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.onclick = function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        };

        // Close mobile menu when clicking nav links
        var navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(function(link) {
            link.onclick = function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            };
        });
    }

    // 3. Highlight Active Menu Link
    var path = window.location.pathname.split("/").pop();
    if (path === "" || path === "index.html") {
        path = "index.html";
    }
    var links = document.querySelectorAll('.nav-link');
    links.forEach(function(link) {
        if (link.getAttribute('href') === path) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 4. Newsletter Form Submission
    var newsletter = document.querySelector('.newsletter-form');
    if (newsletter) {
        newsletter.onsubmit = function(e) {
            e.preventDefault();
            var email = newsletter.querySelector('input[type="email"]').value;
            if (email.trim() !== "") {
                showToast("Thank you for subscribing to our newsletter!", "success");
                newsletter.reset();
            } else {
                showToast("Please enter a valid email address.", "error");
            }
        };
    }
    // 5. Video Modal Controller
    var videoPlayBtn = document.querySelector('.video-play-btn');
    var videoModal = document.getElementById('videoModal');
    var promoVideo = document.getElementById('promoVideo');
    var closeModal = document.querySelector('.close-modal');

    if (videoPlayBtn && videoModal && promoVideo) {
        videoPlayBtn.onclick = function() {
            videoModal.classList.add('active');
            promoVideo.play().catch(function(error) {
                console.log("Video autoplay was prevented by browser restrictions:", error);
            });
        };

        var closeVideoModal = function() {
            videoModal.classList.remove('active');
            promoVideo.pause();
        };

        if (closeModal) {
            closeModal.onclick = closeVideoModal;
        }

        // Close modal when clicking outside the content
        videoModal.onclick = function(e) {
            if (e.target === videoModal) {
                closeVideoModal();
            }
        };
    }
});

// 5. Toast Notification System
function showToast(message, type) {
    var container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    var toast = document.createElement('div');
    // Set type-specific style class
    toast.className = 'toast ' + (type ? 'toast-' + type : '');
    
    // Choose icon
    var icon = '🔔';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '❌';

    toast.innerHTML = '<span>' + icon + '</span> ' + message;
    container.appendChild(toast);

    // Fade/slide in toast
    setTimeout(function() {
        toast.classList.add('show');
    }, 50);

    // Remove toast after 3 seconds
    setTimeout(function() {
        toast.classList.remove('show');
        setTimeout(function() {
            toast.remove();
        }, 300);
    }, 3000);
}

// Make showToast accessible on other pages
window.showToast = showToast;

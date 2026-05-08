/**
 * Império Floricultura & Decorações — Premium Interactions
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Dynamic Navbar & Contrast
    const navbar = document.getElementById('navbar');
    const heroSection = document.getElementById('home');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        // Hide scroll cue on scroll
        const scrollCue = document.getElementById('scroll-cue');
        if (scrollCue) {
            scrollCue.style.opacity = window.scrollY > 100 ? '0' : '1';
            scrollCue.style.transition = 'opacity 0.5s ease';
        }
    });

    // Mobile Navigation Toggle
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const navPill = document.querySelector('.nav-pill');

    if (mobileToggle && navPill) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navPill.classList.toggle('open');
            
            // Prevent scrolling on body when menu is open
            if (navPill.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when clicking a link
        const navLinks = navPill.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navPill.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // 2. Advanced Scroll Reveal Observer
    // Combines fade, slide up, and blur un-reveal for premium feel
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .blur-reveal');

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                // Optional: unobserve if you want it to happen only once
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    // 3. Parallax Effect on Hero Video and About Images
    const heroBg = document.getElementById('hero-bg');
    const parallaxImages = document.querySelectorAll('.parallax-img');
    
    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;
        
        // Hero parallax
        if (scrollY < window.innerHeight) {
            // slower scroll for background
            heroBg.style.transform = `translateY(${scrollY * 0.4}px)`;
        }

        // About section images parallax
        parallaxImages.forEach(img => {
            const rect = img.parentElement.getBoundingClientRect();
            // check if in viewport
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                // move image slightly opposite to scroll
                let relativeScroll = window.innerHeight - rect.top;
                img.style.transform = `scale(1.15) translateY(${relativeScroll * -0.05}px)`;
            }
        });
    });

    // 4. Smooth Scrolling for Anchor Links (Only for internal anchors)
    document.querySelectorAll('.nav-link, .link-editorial').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Only intercept smooth scroll for links starting with '#'
            if (href.startsWith('#') && href !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 85, // Offset for navbar
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 5. Cart Logic (Dynamic Items + WhatsApp Checkout)
    const cartCount = document.querySelector('.cart-count');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsList = document.querySelector('.cart-items-list');
    const whatsappBtn = document.querySelector('.cart-footer .btn-primary');
    const closeBtns = document.querySelectorAll('.close-cart');
    const cartIcon = document.querySelector('.cart-icon');
    
    // Action Modal Elements
    const actionModal = document.getElementById('action-modal');
    const actionOverlay = document.getElementById('action-overlay');
    const btnContinue = document.getElementById('btn-continue');
    const btnGoToCart = document.getElementById('btn-go-to-cart');
    
    let cart = [];
    const WHATSAPP_NUMBER = "5595981075842";
    const ITEM_PRICE = 1.00;

    // Toggle Cart
    const openCart = () => {
        if (cartSidebar) cartSidebar.classList.add('active');
        if (cartOverlay) cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    };

    const closeCart = () => {
        if (cartSidebar) cartSidebar.classList.remove('active');
        if (cartOverlay) cartOverlay.classList.remove('active');
        document.body.style.overflow = ''; 
    };

    const toggleActionModal = (show) => {
        if (show) {
            actionModal.classList.add('active');
            actionOverlay.classList.add('active');
        } else {
            actionModal.classList.remove('active');
            actionOverlay.classList.remove('active');
        }
    };

    if (cartIcon) cartIcon.addEventListener('click', (e) => { e.preventDefault(); openCart(); });
    closeBtns.forEach(btn => btn.addEventListener('click', closeCart));
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    
    // Modal buttons
    if (btnContinue) btnContinue.addEventListener('click', () => toggleActionModal(false));
    if (btnGoToCart) btnGoToCart.addEventListener('click', () => {
        toggleActionModal(false);
        openCart();
    });
    if (actionOverlay) actionOverlay.addEventListener('click', () => toggleActionModal(false));

    // Update Cart UI
    const updateCartUI = () => {
        if (cartCount) cartCount.textContent = cart.length;

        if (cartItemsList) {
            if (cart.length === 0) {
                cartItemsList.innerHTML = `
                    <div class="empty-cart-msg">
                        <i class="ph ph-flower-lotus" style="font-size: 3rem; opacity: 0.3;"></i>
                        <p>Nenhum arranjo selecionado ainda.</p>
                        <a href="produtos.html" class="link-editorial" style="font-size: 1rem; margin-top: 1rem; display: block; text-align: center;">Ver coleções</a>
                    </div>
                `;
            } else {
                cartItemsList.innerHTML = cart.map((item, index) => `
                    <div class="cart-item" style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.5rem; padding: 0.5rem; border-bottom: 1px solid #eee;">
                        <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;">
                        <div style="flex: 1;">
                            <h4 style="font-size: 0.95rem; margin-bottom: 0.1rem;">${item.name}</h4>
                            <p style="font-size: 0.85rem; color: var(--c-primary); font-weight: 600;">R$ 1,00</p>
                        </div>
                        <button onclick="window.removeItem(${index})" style="background: none; border: none; color: #ff4d4d; cursor: pointer; font-size: 1.2rem;"><i class="ph ph-trash"></i></button>
                    </div>
                `).join('');
            }
        }

        // WhatsApp Checkout
        if (whatsappBtn) {
            if (cart.length > 0) {
                const total = (cart.length * ITEM_PRICE).toFixed(2);
                const itemList = cart.map(item => `- ${item.name} (R$ 1,00)`).join('%0A');
                const message = `Olá! Gostaria de fazer um pedido na Império Floricultura:%0A%0A${itemList}%0A%0A*Total: R$ ${total}*%0A%0AFico no aguardo para finalizar!`;
                whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
                whatsappBtn.closest('.cart-footer').querySelector('span').textContent = `R$ ${total.replace('.', ',')}`;
            } else {
                whatsappBtn.href = "#";
                whatsappBtn.closest('.cart-footer').querySelector('span').textContent = "R$ 0,00";
            }
        }
    };

    window.removeItem = (index) => {
        cart.splice(index, 1);
        updateCartUI();
    };

    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const card = btn.closest('.premium-card');
            const name = card.querySelector('h3').textContent;
            const image = card.querySelector('img').src;

            cart.push({ name, image });
            updateCartUI();
            
            if (cartCount) {
                cartCount.style.transform = 'scale(1.3)';
                setTimeout(() => cartCount.style.transform = 'scale(1)', 200);
            }
            
            // Show prompt instead of opening cart
            setTimeout(() => toggleActionModal(true), 300);
        });
    });

    // 6. Multi-Category Product Filtering
    const filterChips = document.querySelectorAll('.filter-chip');
    const productCards = document.querySelectorAll('.premium-card');

    function applyFilters() {
        const activeSize = document.querySelector('.filter-chip.active[data-type="size"]')?.getAttribute('data-filter') || 'all';
        const activePrice = document.querySelector('.filter-chip.active[data-type="price"]')?.getAttribute('data-filter') || 'all';

        productCards.forEach(card => {
            const cardSize = card.getAttribute('data-category');
            const cardPrice = card.getAttribute('data-price-range');

            const matchesSize = (activeSize === 'all' || cardSize === activeSize);
            const matchesPrice = (activePrice === 'all' || cardPrice === activePrice);

            if (matchesSize && matchesPrice) {
                card.classList.remove('hidden');
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                    card.classList.add('hidden');
                }, 300);
            }
        });
    }

    if (filterChips.length > 0) {
        filterChips.forEach(chip => {
            chip.addEventListener('click', () => {
                const type = chip.getAttribute('data-type');
                // Only clear active chips of the SAME type
                document.querySelectorAll(`.filter-chip[data-type="${type}"]`).forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                
                applyFilters();
            });
        });
    }

    // Base state init
    setTimeout(() => {
        window.dispatchEvent(new Event('scroll'));
    }, 100);

});

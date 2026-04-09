// Adobe Target tracking and interaction handlers

// Track page view
console.log('Page loaded for Adobe Target tracking');

// Add to Cart functionality
function addToCart(productName) {
    console.log(`Added ${productName} to cart`);
    
    // Adobe Target conversion tracking would go here
    // Example: adobe.target.trackEvent({ mbox: "orderConfirmPage", params: { orderId: "12345" }});
    
    alert(`${productName} added to cart!`);
}

// Filter products (for products page)
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card[data-category]');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const category = this.getAttribute('data-category');
                
                // Filter products
                productCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
                
                // Track filter selection with Adobe Target
                console.log(`Filter selected: ${category}`);
            });
        });
    }
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            console.log(`Newsletter signup: ${email}`);
            alert('Thank you for subscribing!');
            this.reset();
        });
    }
    
    // Add to Cart buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        if (!button.hasAttribute('onclick')) {
            button.addEventListener('click', function() {
                const productCard = this.closest('.product-card');
                const productName = productCard.querySelector('h3').textContent;
                addToCart(productName);
            });
        }
    });
    
    // Track CTA button clicks
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('CTA button clicked');
            // Adobe Target goal tracking would go here
        });
    });
});

// Contact form submission
function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.querySelector('#name').value;
    const email = form.querySelector('#email').value;
    
    console.log(`Contact form submitted by: ${name} (${email})`);
    alert('Thank you for your message! We will get back to you soon.');
    form.reset();
    
    // Adobe Target conversion tracking would go here
    return false;
}

// Adobe Target mbox tracking helper
function trackMbox(mboxName, params = {}) {
    console.log(`Tracking mbox: ${mboxName}`, params);
    // When you integrate real Adobe Target, use:
    // adobe.target.trackEvent({ mbox: mboxName, params: params });
}

// Example: Track page engagement
let engagementTime = 0;
setInterval(() => {
    engagementTime += 5;
    if (engagementTime % 30 === 0) {
        console.log(`User engaged for ${engagementTime} seconds`);
        // Track engagement milestone
    }
}, 5000);

// Scroll tracking for Adobe Target
let scrollDepth = 0;
window.addEventListener('scroll', function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = Math.round((winScroll / height) * 100);
    
    if (scrolled > scrollDepth) {
        scrollDepth = scrolled;
        if (scrollDepth >= 25 && scrollDepth < 50) {
            console.log('Scrolled 25%');
        } else if (scrollDepth >= 50 && scrollDepth < 75) {
            console.log('Scrolled 50%');
        } else if (scrollDepth >= 75) {
            console.log('Scrolled 75%');
        }
    }
});

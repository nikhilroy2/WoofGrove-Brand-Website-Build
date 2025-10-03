// Woof Grove Website JavaScript

// DOM Elements
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const cartToggle = document.getElementById('cart-toggle');
const cartSidebar = document.getElementById('cart-sidebar');
const cartClose = document.getElementById('cart-close');
const cartOverlay = document.getElementById('cart-overlay');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');

// E-commerce State Management
let cart = JSON.parse(localStorage.getItem('woofGroveCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('woofGroveWishlist')) || [];
let recentlyViewed = JSON.parse(localStorage.getItem('woofGroveRecentlyViewed')) || [];
let userPreferences = JSON.parse(localStorage.getItem('woofGroveUserPreferences')) || {
    currency: 'USD',
    language: 'en',
    notifications: true
};

// Order Management
let orders = JSON.parse(localStorage.getItem('woofGroveOrders')) || [];
let currentOrder = null;

// Product Data
const products = {
    'classic-leather': {
        id: 'classic-leather',
        name: 'Classic Leather Leash',
        price: 89,
        originalPrice: 120,
        image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        description: 'Premium leather leash with brass hardware',
        collection: 'Classic',
        inStock: true,
        stock: 15,
        rating: 4.8,
        reviews: 127,
        features: ['Premium Leather', 'Brass Hardware', 'Lifetime Warranty', 'Handcrafted'],
        sizes: ['Small (4ft)', 'Medium (6ft)', 'Large (8ft)'],
        colors: ['Brown', 'Black', 'Tan']
    },
    'adventure-nylon': {
        id: 'adventure-nylon',
        name: 'Adventure Nylon Leash',
        price: 79,
        originalPrice: 99,
        image: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        description: 'Weather-resistant leash for active dogs',
        collection: 'Adventure',
        inStock: true,
        stock: 23,
        rating: 4.9,
        reviews: 89,
        features: ['Weather Resistant', 'Durable Nylon', 'Reflective Strip', 'Quick Release'],
        sizes: ['Small (4ft)', 'Medium (6ft)', 'Large (8ft)'],
        colors: ['Black', 'Blue', 'Red', 'Green']
    },
    'luxury-gold': {
        id: 'luxury-gold',
        name: 'Luxury Gold Leash',
        price: 149,
        originalPrice: 199,
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        description: 'Handcrafted with exotic materials and gold accents',
        collection: 'Luxury',
        inStock: true,
        stock: 8,
        rating: 5.0,
        reviews: 45,
        features: ['Exotic Materials', 'Gold Accents', 'Handcrafted', 'Limited Edition'],
        sizes: ['Medium (6ft)', 'Large (8ft)'],
        colors: ['Gold', 'Silver', 'Rose Gold']
    },
    'classic-brown': {
        id: 'classic-brown',
        name: 'Classic Brown Leash',
        price: 95,
        originalPrice: 130,
        image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        description: 'Rich brown leather with traditional styling',
        collection: 'Classic',
        inStock: true,
        stock: 12,
        rating: 4.7,
        reviews: 93,
        features: ['Rich Brown Leather', 'Traditional Styling', 'Durable Construction'],
        sizes: ['Small (4ft)', 'Medium (6ft)', 'Large (8ft)'],
        colors: ['Brown', 'Dark Brown']
    },
    'trail-master': {
        id: 'trail-master',
        name: 'Trail Master Leash',
        price: 85,
        originalPrice: 110,
        image: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        description: 'Heavy-duty leash built for hiking and outdoor adventures',
        collection: 'Adventure',
        inStock: true,
        stock: 18,
        rating: 4.6,
        reviews: 67,
        features: ['Heavy Duty', 'Hiking Grade', 'Weather Resistant', 'Shock Absorbing'],
        sizes: ['Medium (6ft)', 'Large (8ft)', 'Extra Large (10ft)'],
        colors: ['Black', 'Camo', 'Orange']
    },
    'royal-collection': {
        id: 'royal-collection',
        name: 'Royal Collection Leash',
        price: 199,
        originalPrice: 299,
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        description: 'Exquisite craftsmanship with precious metals and rare materials',
        collection: 'Luxury',
        inStock: true,
        stock: 5,
        rating: 5.0,
        reviews: 23,
        features: ['Precious Metals', 'Rare Materials', 'Exquisite Craftsmanship', 'Certificate of Authenticity'],
        sizes: ['Medium (6ft)', 'Large (8ft)'],
        colors: ['Gold', 'Platinum', 'Rose Gold']
    }
};

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeCart();
    initializeWishlist();
    initializeProductFeatures();
    initializeSmoothScrolling();
    initializeLazyLoading();
    initializeSearch();
    initializeFilters();
    initializeGallery();
    initializeTestimonials();
    updateCartDisplay();
    updateWishlistDisplay();
    
    // Add hero animation
    setTimeout(() => {
        const heroTitle = document.querySelector('#home h1');
        if (heroTitle) {
            heroTitle.classList.add('hero-fade-in');
        }
    }, 100);
    
    // Initialize Stripe
    initializeStripe();
});

// Navigation Functions
function initializeNavigation() {
    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu when clicking on links
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
}

function toggleMobileMenu() {
    mobileMenu.classList.toggle('hidden');
    if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('mobile-menu-slide');
    }
}

function closeMobileMenu() {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('mobile-menu-slide');
}

// Cart Functions
function initializeCart() {
    // Cart toggle
    if (cartToggle) {
        cartToggle.addEventListener('click', toggleCart);
    }
    
    // Cart close
    if (cartClose) {
        cartClose.addEventListener('click', closeCart);
    }
    
    // Cart overlay
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCart);
    }
    
    // Checkout button
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }
}

function toggleCart() {
    cartSidebar.classList.toggle('translate-x-full');
    cartOverlay.classList.toggle('hidden');
    document.body.classList.toggle('overflow-hidden');
    
    if (!cartSidebar.classList.contains('translate-x-full')) {
        cartSidebar.classList.add('cart-slide-in');
        updateCartDisplay(); // Update cart display when opened
    }
}

function closeCart() {
    cartSidebar.classList.add('translate-x-full');
    cartOverlay.classList.add('hidden');
    cartSidebar.classList.remove('cart-slide-in');
    document.body.classList.remove('overflow-hidden');
}

function addToCart(productId, quantity = 1) {
    const product = products[productId];
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`, 'success');
    
    // Open cart sidebar automatically
    if (cartSidebar && cartSidebar.classList.contains('translate-x-full')) {
        cartSidebar.classList.remove('translate-x-full');
        if (cartOverlay) {
            cartOverlay.classList.remove('hidden');
        }
        document.body.classList.add('overflow-hidden');
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    showNotification('Item removed from cart', 'info');
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            updateCartDisplay();
        }
    }
}

function saveCart() {
    localStorage.setItem('woofGroveCart', JSON.stringify(cart));
}

function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items display
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-8">
                <i class="fas fa-shopping-cart text-4xl text-gray-300 mb-4 block"></i>
                <p class="text-gray-500">Your cart is empty</p>
            </div>
        `;
        cartTotal.textContent = '$0.00';
        checkoutBtn.disabled = true;
        checkoutBtn.classList.add('opacity-50', 'cursor-not-allowed');
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="flex items-center space-x-4 mb-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all duration-300">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg">
                <div class="flex-1">
                    <h3 class="font-semibold text-gray-900">${item.name}</h3>
                    <p class="text-sm text-gray-600">$${item.price}</p>
                    <div class="flex items-center space-x-2 mt-2">
                        <button onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})" class="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-all duration-300">
                            <i class="fas fa-minus text-sm"></i>
                        </button>
                        <span class="text-sm font-medium w-8 text-center">${item.quantity}</span>
                        <button onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})" class="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-all duration-300">
                            <i class="fas fa-plus text-sm"></i>
                        </button>
                        <button onclick="removeFromCart('${item.id}')" class="w-8 h-8 bg-red-100 hover:bg-red-200 text-red-600 rounded-full flex items-center justify-center transition-all duration-300 ml-2">
                            <i class="fas fa-trash text-sm"></i>
                        </button>
                    </div>
                </div>
                <div class="text-right">
                    <span class="font-semibold text-woof-brown">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `$${total.toFixed(2)}`;
        checkoutBtn.disabled = false;
        checkoutBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    }
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'warning');
        return;
    }
    
    // Ensure cart data is saved to localStorage
    saveCart();
    
    // Close cart sidebar
    closeCart();
    
    // Show loading notification
    showNotification('Redirecting to checkout...', 'info');
    
    // Redirect to checkout page
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 500);
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Lazy Loading
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy-load');
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icon = type === 'success' ? 'fas fa-check-circle' : 
                 type === 'error' ? 'fas fa-exclamation-circle' : 
                 type === 'warning' ? 'fas fa-exclamation-triangle' : 'fas fa-info-circle';
    
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="${icon} mr-3 text-xl"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Product Modal (for detailed product views)
function openProductModal(productId) {
    const product = products[productId];
    if (!product) return;
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6">
                <div class="flex justify-between items-start mb-4">
                    <h2 class="text-2xl font-bold text-woof-dark">${product.name}</h2>
                    <button onclick="closeProductModal()" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover rounded-lg">
                    </div>
                    
                    <div>
                        <p class="text-gray-600 mb-4">${product.description}</p>
                        <div class="mb-4">
                            <span class="text-3xl font-bold text-woof-brown">$${product.price}</span>
                        </div>
                        
                        <div class="mb-6">
                            <h3 class="font-semibold mb-2">Customer Reviews</h3>
                            <div class="rating mb-2">
                                <span class="star filled">★</span>
                                <span class="star filled">★</span>
                                <span class="star filled">★</span>
                                <span class="star filled">★</span>
                                <span class="star">★</span>
                                <span class="ml-2 text-sm text-gray-600">(4.2/5)</span>
                            </div>
                            <p class="text-sm text-gray-600">"Excellent quality and beautiful craftsmanship!" - Sarah M.</p>
                        </div>
                        
                        <div class="flex space-x-4">
                            <button onclick="addToCart('${productId}')" class="flex-1 bg-woof-brown text-white py-3 rounded-lg font-semibold hover:bg-woof-dark transition-colors">
                                Add to Cart
                            </button>
                            <button onclick="addToCart('${productId}'); closeProductModal();" class="flex-1 border-2 border-woof-brown text-woof-brown py-3 rounded-lg font-semibold hover:bg-woof-brown hover:text-white transition-colors">
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeProductModal();
        }
    });
}

function closeProductModal() {
    const modal = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-50');
    if (modal) {
        modal.remove();
    }
}

// Form Handling
function initializeForms() {
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
    e.target.reset();
}

// Initialize forms when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeForms);

// Search Functionality
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const name = product.querySelector('h3').textContent.toLowerCase();
        const description = product.querySelector('p').textContent.toLowerCase();
        
        if (name.includes(query) || description.includes(query)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Performance Optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize search with debouncing
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }
});

// Wishlist Functions
function initializeWishlist() {
    // Wishlist toggle buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.wishlist-toggle')) {
            const productId = e.target.closest('.wishlist-toggle').dataset.productId;
            toggleWishlist(productId);
        }
    });
}

function toggleWishlist(productId) {
    const product = products[productId];
    if (!product) return;
    
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showNotification(`${product.name} removed from wishlist`, 'info');
    } else {
        wishlist.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            addedAt: new Date().toISOString()
        });
        showNotification(`${product.name} added to wishlist`, 'success');
    }
    
    saveWishlist();
    updateWishlistDisplay();
}

function saveWishlist() {
    localStorage.setItem('woofGroveWishlist', JSON.stringify(wishlist));
}

function updateWishlistDisplay() {
    const wishlistCount = document.getElementById('wishlist-count');
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
    
    // Update wishlist buttons
    document.querySelectorAll('.wishlist-toggle').forEach(button => {
        const productId = button.dataset.productId;
        const isInWishlist = wishlist.some(item => item.id === productId);
        
        if (isInWishlist) {
            button.classList.add('text-red-500');
            button.classList.remove('text-gray-400');
            button.innerHTML = '<i class="fas fa-heart"></i>';
        } else {
            button.classList.add('text-gray-400');
            button.classList.remove('text-red-500');
            button.innerHTML = '<i class="far fa-heart"></i>';
        }
    });
}

// Product Features
function initializeProductFeatures() {
    // Product comparison
    let comparisonList = [];
    
    document.addEventListener('click', function(e) {
        if (e.target.closest('.compare-toggle')) {
            const productId = e.target.closest('.compare-toggle').dataset.productId;
            toggleComparison(productId);
        }
    });
}

function toggleComparison(productId) {
    // Implementation for product comparison
    showNotification('Product comparison feature coming soon!', 'info');
}

// Enhanced Search
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const name = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        const category = card.dataset.category;
        
        if (name.includes(query) || description.includes(query) || category.includes(query)) {
            card.style.display = 'block';
            card.classList.add('search-highlight');
        } else {
            card.style.display = 'none';
            card.classList.remove('search-highlight');
        }
    });
}

// Advanced Filters
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            applyFilter(filter);
            
            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-woof-brown', 'text-white');
                btn.classList.add('bg-gray-200', 'text-gray-700');
            });
            this.classList.add('active', 'bg-woof-brown', 'text-white');
            this.classList.remove('bg-gray-200', 'text-gray-700');
        });
    });
}

function applyFilter(filter) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Recently Viewed Products
function addToRecentlyViewed(productId) {
    const product = products[productId];
    if (!product) return;
    
    // Remove if already exists
    recentlyViewed = recentlyViewed.filter(item => item.id !== productId);
    
    // Add to beginning
    recentlyViewed.unshift({
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image,
        viewedAt: new Date().toISOString()
    });
    
    // Keep only last 10 items
    recentlyViewed = recentlyViewed.slice(0, 10);
    
    localStorage.setItem('woofGroveRecentlyViewed', JSON.stringify(recentlyViewed));
}

// Product Reviews System
function addReview(productId, review) {
    const product = products[productId];
    if (!product) return;
    
    // In a real app, this would be sent to a server
    showNotification('Thank you for your review!', 'success');
}

// Stock Management
function checkStock(productId, quantity = 1) {
    const product = products[productId];
    if (!product) return false;
    
    return product.inStock && product.stock >= quantity;
}

function updateStock(productId, quantity) {
    const product = products[productId];
    if (product) {
        product.stock -= quantity;
        if (product.stock <= 0) {
            product.inStock = false;
        }
    }
}

// Enhanced Cart Functions
function addToCart(productId, quantity = 1, selectedSize = null, selectedColor = null) {
    const product = products[productId];
    if (!product) return;
    
    if (!checkStock(productId, quantity)) {
        showNotification('Sorry, this item is out of stock', 'error');
        return;
    }
    
    const existingItem = cart.find(item => 
        item.id === productId && 
        item.selectedSize === selectedSize && 
        item.selectedColor === selectedColor
    );
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity,
            selectedSize: selectedSize,
            selectedColor: selectedColor,
            addedAt: new Date().toISOString()
        });
    }
    
    updateStock(productId, quantity);
    addToRecentlyViewed(productId);
    saveCart();
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`, 'success');
    
    // Open cart sidebar automatically
    if (cartSidebar && cartSidebar.classList.contains('translate-x-full')) {
        cartSidebar.classList.remove('translate-x-full');
        if (cartOverlay) {
            cartOverlay.classList.remove('hidden');
        }
        document.body.classList.add('overflow-hidden');
    }
}

// Order Management
function createOrder(orderData) {
    const order = {
        id: 'WG-' + Date.now(),
        items: [...cart],
        customer: orderData,
        total: calculateCartTotal(),
        status: 'pending',
        createdAt: new Date().toISOString(),
        shippingAddress: orderData.shippingAddress,
        billingAddress: orderData.billingAddress,
        paymentMethod: orderData.paymentMethod
    };
    
    orders.push(order);
    localStorage.setItem('woofGroveOrders', JSON.stringify(orders));
    
    // Clear cart after successful order
    cart = [];
    saveCart();
    updateCartDisplay();
    
    return order;
}

function calculateCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Discount and Promo Codes
const promoCodes = {
    'WELCOME10': { discount: 0.1, type: 'percentage', description: '10% off your first order' },
    'SAVE20': { discount: 20, type: 'fixed', description: '$20 off orders over $100' },
    'FREESHIP': { discount: 0, type: 'shipping', description: 'Free shipping on your order' }
};

function applyPromoCode(code) {
    const promo = promoCodes[code.toUpperCase()];
    if (promo) {
        showNotification(`Promo code applied: ${promo.description}`, 'success');
        return promo;
    } else {
        showNotification('Invalid promo code', 'error');
        return null;
    }
}

// Analytics and Tracking
function trackEvent(eventName, eventData = {}) {
    // In a real app, this would send data to analytics service
    console.log('Event tracked:', eventName, eventData);
}

function trackPurchase(order) {
    trackEvent('purchase', {
        orderId: order.id,
        total: order.total,
        items: order.items.length
    });
}

// Gallery Functions
function initializeGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Add click handlers for gallery items
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('h3').textContent;
            const description = this.querySelector('p').textContent;
            
            openImageModal(img.src, title, description);
        });
    });
    
    // Add intersection observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

function openImageModal(imageSrc, title, description) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div class="relative">
                <img src="${imageSrc}" alt="${title}" class="w-full h-96 object-cover rounded-t-2xl">
                <button onclick="closeImageModal()" class="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 transition-all">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            <div class="p-8">
                <h3 class="text-2xl font-bold text-woof-dark mb-4">${title}</h3>
                <p class="text-gray-700 mb-6">${description}</p>
                <button onclick="closeImageModal()" class="bg-woof-brown text-white px-6 py-3 rounded-lg hover:bg-woof-dark transition-colors">
                    Close
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeImageModal();
        }
    });
}

function closeImageModal() {
    const modal = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-75');
    if (modal) {
        modal.remove();
    }
}

// Testimonials Functions
function initializeTestimonials() {
    const testimonialCards = document.querySelectorAll('.bg-white.p-8.rounded-2xl.shadow-lg');
    
    // Add intersection observer for testimonial animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    testimonialCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        observer.observe(card);
    });
    
    // Add testimonial carousel functionality
    let currentTestimonial = 0;
    const testimonials = Array.from(testimonialCards);
    
    // Auto-rotate testimonials (optional)
    setInterval(() => {
        testimonials.forEach((testimonial, index) => {
            if (index === currentTestimonial) {
                testimonial.style.transform = 'scale(1.05)';
                testimonial.style.transition = 'transform 0.3s ease';
            } else {
                testimonial.style.transform = 'scale(1)';
            }
        });
        
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    }, 5000);
}

// Enhanced masonry layout
function initializeMasonryLayout() {
    const gallery = document.querySelector('.masonry-gallery');
    if (!gallery) return;
    
    // Recalculate layout on window resize
    window.addEventListener('resize', debounce(() => {
        // Force reflow for better masonry layout
        gallery.style.display = 'none';
        gallery.offsetHeight; // Trigger reflow
        gallery.style.display = 'block';
    }, 250));
}

// Test function to add sample products
function addTestProducts() {
    addToCart('classic-leather', 1);
    addToCart('adventure-nylon', 2);
    updateCartDisplay();
}

// Debug function to check cart elements
function debugCart() {
    console.log('Cart Elements Debug:');
    console.log('cartToggle:', cartToggle);
    console.log('cartSidebar:', cartSidebar);
    console.log('cartClose:', cartClose);
    console.log('cartOverlay:', cartOverlay);
    console.log('cartItems:', cartItems);
    console.log('cartTotal:', cartTotal);
    console.log('checkoutBtn:', checkoutBtn);
    console.log('Current cart:', cart);
}

// Stripe Payment Integration
function initializeStripe() {
    // Add Stripe script if not already loaded
    if (!document.querySelector('script[src*="stripe"]')) {
        const script = document.createElement('script');
        script.src = 'https://js.stripe.com/v3/';
        script.onload = function() {
            window.stripe = Stripe('pk_test_51234567890abcdef'); // Replace with your publishable key
        };
        document.head.appendChild(script);
    }
}

function processStripePayment() {
    if (!window.stripe) {
        showNotification('Payment system not ready. Please try again.', 'error');
        return;
    }
    
    const total = calculateCartTotal();
    if (total === 0) {
        showNotification('Your cart is empty', 'warning');
        return;
    }
    
    // Create payment intent
    fetch('/create-payment-intent', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            amount: Math.round(total * 100), // Convert to cents
            currency: 'usd',
            items: cart
        })
    })
    .then(response => response.json())
    .then(data => {
        return window.stripe.confirmCardPayment(data.clientSecret);
    })
    .then(result => {
        if (result.error) {
            showNotification(result.error.message, 'error');
        } else {
            showNotification('Payment successful!', 'success');
            // Clear cart and redirect
            cart = [];
            localStorage.setItem('woofGroveCart', JSON.stringify(cart));
            updateCartDisplay();
            window.location.href = 'confirmation.html';
        }
    })
    .catch(error => {
        console.error('Payment error:', error);
        showNotification('Payment failed. Please try again.', 'error');
    });
}

// Export functions for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.toggleWishlist = toggleWishlist;
window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;
window.addToRecentlyViewed = addToRecentlyViewed;
window.applyPromoCode = applyPromoCode;
window.createOrder = createOrder;
window.openImageModal = openImageModal;
window.closeImageModal = closeImageModal;
window.addTestProducts = addTestProducts;
window.processStripePayment = processStripePayment;

// ============================================
// TRADUCCIONES - ESPAÑOL E INGLÉS
// ============================================
const translations = {
    es: {
        nav: {
            home: 'Inicio',
            motorcycles: 'Motocicletas',
            parts: 'Repuestos',
            accessories: 'Accesorios',
            login: 'Iniciar Sesión',
            logout: 'Cerrar Sesión'
        },
        hero: {
            title: 'Tu Destino para Motos y Repuestos',
            subtitle: 'Descubre las mejores motocicletas y partes premium',
            cta: 'Ver Catálogo'
        },
        filters: {
            title: 'Filtros',
            category: 'Categoría',
            all: 'Todo',
            motorcycles: 'Motocicletas',
            parts: 'Repuestos',
            accessories: 'Accesorios',
            brand: 'Marca',
            priceRange: 'Rango de Precio',
            search: 'Buscar productos'
        },
        products: {
            addToCart: 'Agregar al Carrito',
            inStock: 'En Stock',
            outOfStock: 'Agotado',
            reviews: 'reseñas'
        },
        cart: {
            title: 'Carrito de Compras',
            empty: 'Tu carrito está vacío',
            total: 'Total',
            checkout: 'Proceder al Pago',
            continueShopping: 'Continuar Comprando',
            remove: 'Eliminar',
            subtotal: 'Subtotal'
        },
        auth: {
            loginTitle: 'Iniciar Sesión',
            registerTitle: 'Crear Cuenta',
            email: 'Correo Electrónico',
            password: 'Contraseña',
            name: 'Nombre Completo',
            login: 'Entrar',
            register: 'Registrarse',
            haveAccount: '¿Ya tienes cuenta?',
            noAccount: '¿No tienes cuenta?',
            loginHere: 'Inicia sesión aquí',
            registerHere: 'Regístrate aquí'
        },
        messages: {
            loginSuccess: '¡Bienvenido!',
            registerSuccess: '¡Cuenta creada exitosamente!',
            addedToCart: 'Producto agregado al carrito',
            checkoutSuccess: '¡Compra realizada con éxito!',
            emptyCart: 'Tu carrito está vacío',
            promoApplied: '¡Código de descuento aplicado!',
            promoInvalid: 'Código de descuento inválido',
            reviewAdded: '¡Reseña agregada exitosamente!'
        }
    },
    en: {
        nav: {
            home: 'Home',
            motorcycles: 'Motorcycles',
            parts: 'Parts',
            accessories: 'Accessories',
            login: 'Login',
            logout: 'Logout'
        },
        hero: {
            title: 'Your Destination for Bikes and Parts',
            subtitle: 'Discover the best motorcycles and premium parts',
            cta: 'View Catalog'
        },
        filters: {
            title: 'Filters',
            category: 'Category',
            all: 'All',
            motorcycles: 'Motorcycles',
            parts: 'Parts',
            accessories: 'Accessories',
            brand: 'Brand',
            priceRange: 'Price Range',
            search: 'Search products'
        },
        products: {
            addToCart: 'Add to Cart',
            inStock: 'In Stock',
            outOfStock: 'Out of Stock',
            reviews: 'reviews'
        },
        cart: {
            title: 'Shopping Cart',
            empty: 'Your cart is empty',
            total: 'Total',
            checkout: 'Proceed to Checkout',
            continueShopping: 'Continue Shopping',
            remove: 'Remove',
            subtotal: 'Subtotal'
        },
        auth: {
            loginTitle: 'Login',
            registerTitle: 'Create Account',
            email: 'Email',
            password: 'Password',
            name: 'Full Name',
            login: 'Login',
            register: 'Register',
            haveAccount: 'Already have an account?',
            noAccount: "Don't have an account?",
            loginHere: 'Login here',
            registerHere: 'Register here'
        },
        messages: {
            loginSuccess: 'Welcome!',
            registerSuccess: 'Account created successfully!',
            addedToCart: 'Product added to cart',
            checkoutSuccess: 'Purchase completed successfully!',
            emptyCart: 'Your cart is empty',
            promoApplied: 'Promo code applied!',
            promoInvalid: 'Invalid promo code',
            reviewAdded: 'Review added successfully!'
        }
    }
};

// ============================================
// BASE DE DATOS DE PRODUCTOS CON IMÁGENES SIMILARES
// ============================================
const products = [
    {
        id: 1,
        name: 'Yamaha R6',
        category: 'motorcycles',
        brand: 'Yamaha',
        price: 12500,
        image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&auto=format&fit=crop', // Yamaha deportiva azul
        stock: 5,
        description: '600cc Sport Bike - Excelente para pista'
    },
    {
        id: 2,
        name: 'Honda CBR1000RR',
        category: 'motorcycles',
        brand: 'Honda',
        price: 18900,
        image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400',
        stock: 3,
        description: '1000cc Racing Machine - Potencia máxima'
    },
    {
        id: 3,
        name: 'Kawasaki Ninja ZX-6R',
        category: 'motorcycles',
        brand: 'Kawasaki',
        price: 11200,
        image: 'https://i.pinimg.com/1200x/92/ee/ad/92eeadec5c899ac1d0c7187d72711bf8.jpg', // Kawasaki verde característica
        stock: 7,
        description: '636cc Sport Performance - Ágil y potente'
    },
    {
        id: 4,
        name: 'Ducati Panigale V4',
        category: 'motorcycles',
        brand: 'Ducati',
        price: 28500,
        image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=400',
        stock: 2,
        description: 'Italian Racing Excellence - Tecnología de F1'
    },
    {
        id: 5,
        name: 'Suzuki GSX-R750',
        category: 'motorcycles',
        brand: 'Suzuki',
        price: 13800,
        image: 'https://i.pinimg.com/1200x/45/ce/b4/45ceb49311093a2a982da568e88792f7.jpg', // Suzuki azul y blanca
        stock: 4,
        description: '750cc Performance Beast - Equilibrio perfecto'
    },
    {
        id: 6,
        name: 'BMW S1000RR',
        category: 'motorcycles',
        brand: 'BMW',
        price: 19500,
        image: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=400',
        stock: 3,
        description: 'German Engineering Power - Precisión alemana'
    },
    {
        id: 7,
        name: 'Helmet AGV Pista GP',
        category: 'accessories',
        brand: 'AGV',
        price: 899,
        image: 'https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=400',
        stock: 15,
        description: 'Racing Full-Face Helmet - Certificación FIM'
    },
    {
        id: 8,
        name: 'Alpinestars Racing Suit',
        category: 'accessories',
        brand: 'Alpinestars',
        price: 1250,
        image: 'https://i.pinimg.com/1200x/93/87/a8/9387a81569b40fbcdb8d7d190867d8e2.jpg', // Traje de cuero de carreras
        stock: 8,
        description: 'Professional Leather Suit - Protección nivel race'
    },
    {
        id: 9,
        name: 'Akrapovic Exhaust',
        category: 'parts',
        brand: 'Akrapovic',
        price: 1850,
        image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400',
        stock: 12,
        description: 'Titanium Full System - +15% potencia'
    },
    {
        id: 10,
        name: 'Brembo Brake Kit',
        category: 'parts',
        brand: 'Brembo',
        price: 2200,
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400',
        stock: 10,
        description: 'Racing Brake System - Frenada profesional'
    },
    {
        id: 11,
        name: 'Öhlins Suspension',
        category: 'parts',
        brand: 'Öhlins',
        price: 3100,
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400',
        stock: 6,
        description: 'Premium Fork & Shock - Ajuste electrónico'
    },
    {
        id: 12,
        name: 'K&N Air Filter',
        category: 'parts',
        brand: 'K&N',
        price: 95,
        image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400',
        stock: 25,
        description: 'High-Flow Performance Filter - Lavable'
    },
    {
        id: 13,
        name: 'Dainese Racing Gloves',
        category: 'accessories',
        brand: 'Dainese',
        price: 189,
        image: 'https://i.pinimg.com/736x/06/62/5a/06625ace1f6c8f8af4dcf2e1a12a97b2.jpg', // Guantes de carreras
        stock: 20,
        description: 'Carbon Fiber Protection - Control táctil'
    },
    {
        id: 14,
        name: 'Sena Bluetooth Headset',
        category: 'accessories',
        brand: 'Sena',
        price: 249,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        stock: 18,
        description: 'Rider Communication System - Música y llamadas'
    },
    {
        id: 15,
        name: 'Michelin Power GP',
        category: 'parts',
        brand: 'Michelin',
        price: 420,
        image: 'https://i.pinimg.com/736x/99/77/f4/9977f4042836e7bf08036bdad0ecf880.jpg', // Neumáticos de carrera
        stock: 30,
        description: 'Racing Tire Set - Máximo agarre en seco'
    },
    {
        id: 16,
        name: 'TCX Racing Boots',
        category: 'accessories',
        brand: 'TCX',
        price: 349,
        image: 'https://i.pinimg.com/1200x/7f/6c/53/7f6c538d9372592167758f35f0fc7ba0.jpg', // Botas de moto
        stock: 12,
        description: 'Professional Track Boots - Protección nivel competición'
    },
    {
        id: 17,
        name: 'Shoei X-Fourteen',
        category: 'accessories',
        brand: 'Shoei',
        price: 750,
        image: 'https://i.pinimg.com/1200x/09/2a/39/092a39dae28d1fb148777d07f31cdb65.jpg', // Casco Shoei
        stock: 10,
        description: 'Casco racing - Aerodinámica avanzada'
    },
    {
        id: 18,
        name: 'Revit Jacket',
        category: 'accessories',
        brand: 'Revit',
        price: 450,
        image: 'https://i.pinimg.com/736x/27/38/c2/2738c2b4f418651ecab837da7dca1302.jpg', // Chaqueta motera
        stock: 15,
        description: 'Chaquetas de protección - Impermeable'
    }
];

// ============================================
// PROMOCIONES Y DESCUENTOS
// ============================================
const promotions = [
    { code: 'BIENVENIDA10', discount: 10, type: 'percent' },
    { code: 'MOTO25', discount: 25, type: 'fixed' },
    { code: 'RACE15', discount: 15, type: 'percent' }
];

// ============================================
// VARIABLES GLOBALES
// ============================================
let currentLanguage = 'es';
let currentUser = null;
let cart = [];
let registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let reviews = JSON.parse(localStorage.getItem('reviews')) || {};
let currentPromo = null;
let currentProductReviews = null;

// ============================================
// INICIALIZACIÓN
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    loadBrands();
    updateTranslations();
    loadUserData();
    updateAdminStats();
});

// ============================================
// SISTEMA DE NOTIFICACIONES
// ============================================
function showNotification(message, type = 'success') {
    const container = document.getElementById('notificationsContainer');
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    container.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 4000);
}

// ============================================
// SISTEMA DE TRADUCCIÓN
// ============================================
function changeLanguage(lang) {
    currentLanguage = lang;
    
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    updateTranslations();
    
    const filtersSection = document.getElementById('filtersSection');
    if (filtersSection.style.display !== 'none') {
        applyFilters();
    }
}

function updateTranslations() {
    const t = translations[currentLanguage];
    
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let value = t;
        
        keys.forEach(k => {
            if (value) value = value[k];
        });
        
        if (value) {
            element.textContent = value;
        }
    });
}

// ============================================
// NAVEGACIÓN
// ============================================
function showHome() {
    document.getElementById('heroSection').style.display = 'block';
    document.getElementById('filtersSection').style.display = 'none';
    document.getElementById('productsGrid').innerHTML = '';
}

function showCatalog() {
    document.getElementById('heroSection').style.display = 'none';
    document.getElementById('filtersSection').style.display = 'block';
    applyFilters();
}

function filterByCategory(category) {
    showCatalog();
    document.getElementById('categoryFilter').value = category;
    applyFilters();
}

// ============================================
// SISTEMA DE FILTROS
// ============================================
function loadBrands() {
    const brands = [...new Set(products.map(p => p.brand))];
    const select = document.getElementById('brandFilter');
    select.innerHTML = '<option value="all">Todas / All</option>';
    
    brands.sort().forEach(brand => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand;
        select.appendChild(option);
    });
}

function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const brand = document.getElementById('brandFilter').value;
    const maxPrice = parseInt(document.getElementById('priceRange').value);
    const sortBy = document.getElementById('sortFilter').value;
    
    document.getElementById('priceValue').textContent = maxPrice.toLocaleString();
    
    let filtered = products.filter(product => {
        const matchSearch = product.name.toLowerCase().includes(searchTerm) || 
                          product.description.toLowerCase().includes(searchTerm) ||
                          product.brand.toLowerCase().includes(searchTerm);
        const matchCategory = category === 'all' || product.category === category;
        const matchBrand = brand === 'all' || product.brand === brand;
        const matchPrice = product.price <= maxPrice;
        
        return matchSearch && matchCategory && matchBrand && matchPrice;
    });
    
    // Ordenar productos
    filtered.sort((a, b) => {
        switch(sortBy) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'name-desc':
                return b.name.localeCompare(a.name);
            case 'price':
                return a.price - b.price;
            case 'price-desc':
                return b.price - a.price;
            default:
                return 0;
        }
    });
    
    displayProducts(filtered);
}

// ============================================
// MOSTRAR PRODUCTOS
// ============================================
function displayProducts(productList) {
    const grid = document.getElementById('productsGrid');
    const t = translations[currentLanguage];
    
    if (productList.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 3rem; color: #666; font-size: 1.2rem;">No se encontraron productos / No products found</p>';
        return;
    }
    
    grid.innerHTML = '';
    
    productList.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        const categoryTranslations = {
            'motorcycles': currentLanguage === 'es' ? 'Motocicletas' : 'Motorcycles',
            'parts': currentLanguage === 'es' ? 'Repuestos' : 'Parts',
            'accessories': currentLanguage === 'es' ? 'Accesorios' : 'Accessories'
        };
        
        const productReviews = reviews[product.id] || [];
        const averageRating = productReviews.length > 0 
            ? (productReviews.reduce((sum, review) => sum + review.rating, 0) / productReviews.length).toFixed(1)
            : 0;
        
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <span class="product-category">${categoryTranslations[product.category]}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-brand">${product.brand}</p>
                <p class="product-description">${product.description}</p>
                
                ${averageRating > 0 ? `
                    <div class="product-rating">
                        ${'★'.repeat(Math.round(averageRating))}${'☆'.repeat(5 - Math.round(averageRating))}
                        <span style="color: #666; font-size: 0.8rem;"> (${averageRating})</span>
                    </div>
                    <p class="product-reviews" onclick="showReviews(${product.id})">
                        ${productReviews.length} ${t.products.reviews}
                    </p>
                ` : ''}
                
                <div class="product-price">$${product.price.toLocaleString()}</div>
                <p class="product-stock ${product.stock === 0 ? 'out' : ''}">
                    ${product.stock > 0 ? t.products.inStock + ': ' + product.stock : t.products.outOfStock}
                </p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                    ${t.products.addToCart}
                </button>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// ============================================
// SISTEMA DE CARRITO
// ============================================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const t = translations[currentLanguage];
    
    if (!product || product.stock === 0) {
        showNotification(currentLanguage === 'es' ? 'Producto no disponible' : 'Product not available', 'error');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
        } else {
            showNotification(currentLanguage === 'es' ? 'Stock máximo alcanzado' : 'Maximum stock reached', 'warning');
            return;
        }
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    showNotification(t.messages.addedToCart);
    saveCartData();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function toggleCart() {
    displayCart();
    document.getElementById('cartModal').classList.add('active');
}

function displayCart() {
    const container = document.getElementById('cartItems');
    const t = translations[currentLanguage];
    
    if (cart.length === 0) {
        container.innerHTML = `<p class="empty-cart">${t.cart.empty}</p>`;
        document.getElementById('cartSubtotal').textContent = '0';
        document.getElementById('cartTotal').textContent = '0';
        document.getElementById('cartDiscountSection').style.display = 'none';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toLocaleString()}</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span class="qty-display">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
            </div>
        </div>
    `).join('');
    
    updateCartTotals();
}

function updateQuantity(productId, newQuantity) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);
    
    if (newQuantity === 0) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.stock) {
        showNotification(currentLanguage === 'es' ? 'Stock máximo: ' + product.stock : 'Maximum stock: ' + product.stock, 'warning');
        return;
    }
    
    if (cartItem) {
        cartItem.quantity = newQuantity;
        updateCartCount();
        displayCart();
        saveCartData();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    displayCart();
    saveCartData();
}

function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let discount = 0;
    
    if (currentPromo) {
        discount = currentPromo.type === 'percent' 
            ? (subtotal * currentPromo.discount / 100)
            : currentPromo.discount;
    }
    
    const total = subtotal - discount;
    
    document.getElementById('cartSubtotal').textContent = subtotal.toLocaleString();
    document.getElementById('cartTotal').textContent = total.toLocaleString();
    
    if (discount > 0) {
        document.getElementById('cartDiscountSection').style.display = 'flex';
        document.getElementById('cartDiscount').textContent = discount.toLocaleString();
    } else {
        document.getElementById('cartDiscountSection').style.display = 'none';
    }
}

function applyPromoCode() {
    const codeInput = document.getElementById('promoCodeInput');
    const code = codeInput.value.trim().toUpperCase();
    const messageElement = document.getElementById('promoMessage');
    const t = translations[currentLanguage];
    
    const promo = promotions.find(p => p.code === code);
    
    if (promo) {
        currentPromo = promo;
        updateCartTotals();
        messageElement.textContent = t.messages.promoApplied;
        messageElement.className = 'success';
        showNotification(t.messages.promoApplied);
    } else {
        currentPromo = null;
        updateCartTotals();
        messageElement.textContent = t.messages.promoInvalid;
        messageElement.className = 'error';
    }
}

function completePurchase() {
    const t = translations[currentLanguage];
    
    if (cart.length === 0) {
        showNotification(t.messages.emptyCart, 'error');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = currentPromo ? 
        (currentPromo.type === 'percent' ? (subtotal * currentPromo.discount / 100) : currentPromo.discount) 
        : 0;
    const total = subtotal - discount;
    
    const order = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        items: [...cart],
        subtotal: subtotal,
        discount: discount,
        total: total,
        status: 'completado',
        user: currentUser ? currentUser.email : 'invitado',
        promoCode: currentPromo ? currentPromo.code : null
    };
    
    orders.unshift(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Actualizar stock
    cart.forEach(cartItem => {
        const product = products.find(p => p.id === cartItem.id);
        if (product) {
            product.stock -= cartItem.quantity;
        }
    });
    
    // Limpiar carrito
    cart = [];
    currentPromo = null;
    updateCartCount();
    saveCartData();
    
    // Mostrar confirmación
    showOrderConfirmation(order);
    closeModal('cartModal');
    
    showNotification(t.messages.checkoutSuccess + ' Total: $' + total.toLocaleString());
    updateAdminStats();
}

function showOrderConfirmation(order) {
    const details = document.getElementById('orderDetails');
    details.innerHTML = `
        <p><strong>Número de Pedido:</strong> #${order.id}</p>
        <p><strong>Fecha:</strong> ${order.date}</p>
        <p><strong>Total:</strong> $${order.total.toLocaleString()}</p>
        <p><strong>Artículos:</strong> ${order.items.reduce((sum, item) => sum + item.quantity, 0)}</p>
        ${order.promoCode ? `<p><strong>Código promocional:</strong> ${order.promoCode}</p>` : ''}
    `;
    
    document.getElementById('orderConfirmationModal').classList.add('active');
}

// ============================================
// SISTEMA DE PEDIDOS
// ============================================
function showOrderHistory() {
    const userOrders = currentUser 
        ? orders.filter(order => order.user === currentUser.email)
        : [];
    
    const ordersList = document.getElementById('ordersList');
    
    if (userOrders.length === 0) {
        ordersList.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">No hay pedidos registrados</p>';
    } else {
        ordersList.innerHTML = userOrders.map(order => `
            <div class="order-item">
                <div class="order-header">
                    <span class="order-id">Pedido #${order.id}</span>
                    <span class="order-date">${order.date}</span>
                    <span class="order-status">${order.status}</span>
                </div>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div>${item.name} x${item.quantity} - $${(item.price * item.quantity).toLocaleString()}</div>
                    `).join('')}
                </div>
                <div class="order-total">Total: $${order.total.toLocaleString()}</div>
            </div>
        `).join('');
    }
    
    document.getElementById('ordersModal').classList.add('active');
}

// ============================================
// SISTEMA DE RESEÑAS
// ============================================
function showReviews(productId) {
    currentProductReviews = productId;
    const product = products.find(p => p.id === productId);
    const productReviews = reviews[productId] || [];
    
    document.getElementById('reviewsProductName').textContent = `Reseñas - ${product.name}`;
    
    const reviewsList = document.getElementById('reviewsList');
    const addReviewForm = document.getElementById('addReviewForm');
    
    if (productReviews.length === 0) {
        reviewsList.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">No hay reseñas para este producto</p>';
    } else {
        reviewsList.innerHTML = productReviews.map(review => `
            <div class="review-item">
                <div class="review-header">
                    <span class="review-user">${review.user}</span>
                    <span class="review-date">${review.date}</span>
                </div>
                <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                <p class="review-comment">${review.comment}</p>
            </div>
        `).join('');
    }
    
    // Mostrar formulario de reseña si el usuario está logueado
    if (currentUser) {
        addReviewForm.style.display = 'block';
        document.getElementById('reviewRating').value = '';
        document.getElementById('reviewComment').value = '';
        
        // Reset stars
        document.querySelectorAll('.rating-stars span').forEach(star => {
            star.classList.remove('active');
        });
    } else {
        addReviewForm.style.display = 'none';
    }
    
    document.getElementById('reviewsModal').classList.add('active');
}

function setRating(rating) {
    document.getElementById('reviewRating').value = rating;
    
    document.querySelectorAll('.rating-stars span').forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function submitReview(event) {
    event.preventDefault();
    
    const rating = parseInt(document.getElementById('reviewRating').value);
    const comment = document.getElementById('reviewComment').value.trim();
    const t = translations[currentLanguage];
    
    if (!rating || !comment) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }
    
    if (!reviews[currentProductReviews]) {
        reviews[currentProductReviews] = [];
    }
    
    reviews[currentProductReviews].push({
        user: currentUser.name,
        rating: rating,
        comment: comment,
        date: new Date().toLocaleDateString()
    });
    
    localStorage.setItem('reviews', JSON.stringify(reviews));
    showNotification(t.messages.reviewAdded);
    closeModal('reviewsModal');
    
    // Actualizar vista de productos
    if (document.getElementById('filtersSection').style.display !== 'none') {
        applyFilters();
    }
}

// ============================================
// SISTEMA DE AUTENTICACIÓN
// ============================================
function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('authModal').classList.add('active');
}

function switchToRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
}

function switchToLogin() {
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
}

function handleLogin(event) {
    event.preventDefault();
    const t = translations[currentLanguage];
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = registeredUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        updateUserUI();
        closeModal('authModal');
        showNotification(t.messages.loginSuccess + ' ' + user.name);
        saveUserData();
    } else {
        showNotification(currentLanguage === 'es' ? 'Usuario o contraseña incorrectos' : 'Incorrect email or password', 'error');
    }
}

function handleRegister(event) {
    event.preventDefault();
    const t = translations[currentLanguage];
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const userType = document.getElementById('userType').value;
    
    if (registeredUsers.find(u => u.email === email)) {
        showNotification(currentLanguage === 'es' ? 'El correo ya está registrado' : 'Email already registered', 'error');
        return;
    }
    
    const newUser = { 
        name, 
        email, 
        password, 
        type: userType,
        registrationDate: new Date().toLocaleString()
    };
    
    registeredUsers.push(newUser);
    currentUser = newUser;
    
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    
    updateUserUI();
    closeModal('authModal');
    showNotification(t.messages.registerSuccess);
    saveUserData();
    updateAdminStats();
}

function updateUserUI() {
    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userMenu').style.display = 'flex';
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('ordersBtn').style.display = 'block';
        
        if (currentUser.type === 'admin') {
            document.getElementById('adminBtn').style.display = 'block';
        }
    } else {
        document.getElementById('userMenu').style.display = 'none';
        document.getElementById('loginBtn').style.display = 'block';
        document.getElementById('ordersBtn').style.display = 'none';
        document.getElementById('adminBtn').style.display = 'none';
    }
}

function logout() {
    currentUser = null;
    updateUserUI();
    showNotification(currentLanguage === 'es' ? '¡Hasta pronto!' : 'See you soon!');
    saveUserData();
}

// ============================================
// PANEL DE ADMINISTRACIÓN
// ============================================
function showAdminPanel() {
    updateAdminStats();
    document.getElementById('adminModal').classList.add('active');
}

function updateAdminStats() {
    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
    const totalUsers = registeredUsers.length;
    
    document.getElementById('totalSales').textContent = '$' + totalSales.toLocaleString();
    document.getElementById('totalOrders').textContent = orders.length;
    document.getElementById('totalUsers').textContent = totalUsers;
}

function exportData() {
    const data = {
        products: products,
        orders: orders,
        users: registeredUsers,
        reviews: reviews,
        exportDate: new Date().toLocaleString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `motoshop_data_${Date.now()}.json`;
    link.click();
    
    showNotification('Datos exportados exitosamente');
}
// ============================================
// GESTIÓN DE DATOS LOCALSTORAGE
// ============================================
function saveUserData() {
    if (currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
        localStorage.removeItem('currentUser');
    }
}

function loadUserData() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserUI();
    }
}

function saveCartData() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartData() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// ============================================
// SISTEMA DE MODALES
// ============================================
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}

// ============================================
// GESTIÓN DE PRODUCTOS (ADMIN)
// ============================================
function showProductManager() {
    document.getElementById('productManagerModal').classList.add('active');
}

function addNewProduct(event) {
    event.preventDefault();
    
    const name = document.getElementById('newProductName').value;
    const category = document.getElementById('newProductCategory').value;
    const brand = document.getElementById('newProductBrand').value;
    const price = parseFloat(document.getElementById('newProductPrice').value);
    const stock = parseInt(document.getElementById('newProductStock').value);
    const description = document.getElementById('newProductDescription').value;
    
    const newProduct = {
        id: Date.now(),
        name: name,
        category: category,
        brand: brand,
        price: price,
        image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=400', // Imagen por defecto
        stock: stock,
        description: description
    };
    
    products.push(newProduct);
    showNotification('Producto agregado exitosamente');
    
    // Limpiar formulario
    event.target.reset();
    
    // Actualizar filtros y vista
    loadBrands();
    if (document.getElementById('filtersSection').style.display !== 'none') {
        applyFilters();
    }
}

function clearAllData() {
    if (confirm('¿Estás seguro de que quieres eliminar todos los datos? Esta acción no se puede deshacer.')) {
        localStorage.clear();
        registeredUsers = [];
        orders = [];
        reviews = {};
        cart = [];
        currentUser = null;
        
        updateUserUI();
        updateCartCount();
        updateAdminStats();
        
        showNotification('Todos los datos han sido eliminados', 'info');
    }
}
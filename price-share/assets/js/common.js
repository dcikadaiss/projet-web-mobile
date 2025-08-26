// Common utilities and functions
class PriceShareApp {
    constructor() {
        this.currentUser = null;
        this.products = [];
        this.stores = [
            'Carrefour', 'Auchan', 'Super U', 'Casino', 'Monoprix', 
            'Franprix', 'Leader Price', 'Intermarché', 'Leclerc', 
            'Géant Casino', 'Cora', 'Système U'
        ];
        this.init();
    }

    init() {
        this.loadFromStorage();
        this.checkAuth();
    }

    // Authentication methods
    checkAuth() {
        const savedUser = localStorage.getItem('priceShareCurrentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            return true;
        }
        return false;
    }

    login(username, password) {
        const users = this.getUsers();
        const user = users.find(u => u.username === username && u.password === password);
        
        if (user) {
            this.currentUser = user;
            localStorage.setItem('priceShareCurrentUser', JSON.stringify(user));
            return { success: true, message: 'Connexion réussie!' };
        }
        
        return { success: false, message: 'Nom d\'utilisateur ou mot de passe incorrect' };
    }

    register(userData) {
        const users = this.getUsers();
        
        // Check if username already exists
        if (users.some(u => u.username === userData.username)) {
            return { success: false, message: 'Ce nom d\'utilisateur existe déjà' };
        }
        
        // Validate password confirmation
        if (userData.password !== userData.confirmPassword) {
            return { success: false, message: 'Les mots de passe ne correspondent pas' };
        }
        
        // Create new user
        const newUser = {
            id: Date.now(),
            fullName: userData.fullName,
            username: userData.username,
            phone: userData.phone,
            password: userData.password,
            joinDate: new Date().toISOString(),
            productsAdded: 0
        };
        
        users.push(newUser);
        localStorage.setItem('priceShareUsers', JSON.stringify(users));
        
        // Auto-login
        this.currentUser = newUser;
        localStorage.setItem('priceShareCurrentUser', JSON.stringify(newUser));
        
        return { success: true, message: 'Compte créé avec succès!' };
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('priceShareCurrentUser');
        window.location.href = 'index.html';
    }

    // Data management
    getUsers() {
        return JSON.parse(localStorage.getItem('priceShareUsers') || '[]');
    }

    getProducts() {
        return JSON.parse(localStorage.getItem('priceShareProducts') || '[]');
    }

    saveProducts() {
        localStorage.setItem('priceShareProducts', JSON.stringify(this.products));
    }

    addProduct(productData) {
        const product = {
            id: Date.now(),
            ...productData,
            addedBy: this.currentUser.username,
            date: new Date().toISOString()
        };
        
        this.products.push(product);
        this.saveProducts();
        
        // Update user's product count
        this.currentUser.productsAdded = this.getUserProductCount();
        localStorage.setItem('priceShareCurrentUser', JSON.stringify(this.currentUser));
        
        return product;
    }

    getUserProductCount() {
        return this.products.filter(p => p.addedBy === this.currentUser?.username).length;
    }

    loadFromStorage() {
        this.products = this.getProducts();
        
        // Load sample data if empty
        if (this.products.length === 0) {
            this.loadSampleData();
        }
    }

    loadSampleData() {
        this.products = [
            {
                id: 1,
                name: 'iPhone 15 Pro',
                price: 899000,
                store: 'Carrefour',
                category: 'Électronique',
                description: 'Dernier modèle iPhone avec puce A17 Pro',
                image: null,
                addedBy: 'demo_user',
                date: new Date().toISOString()
            },
            {
                id: 2,
                name: 'Samsung Galaxy S24',
                price: 750000,
                store: 'Auchan',
                category: 'Électronique',
                description: 'Smartphone Android haut de gamme',
                image: null,
                addedBy: 'demo_user',
                date: new Date().toISOString()
            },
            {
                id: 3,
                name: 'MacBook Air M3',
                price: 1200000,
                store: 'Fnac',
                category: 'Électronique',
                description: 'Ordinateur portable Apple avec puce M3',
                image: null,
                addedBy: 'demo_user',
                date: new Date().toISOString()
            },
            {
                id: 4,
                name: 'Riz Basmati 5kg',
                price: 4500,
                store: 'Casino',
                category: 'Alimentation',
                description: 'Riz basmati de qualité supérieure',
                image: null,
                addedBy: 'demo_user',
                date: new Date().toISOString()
            },
            {
                id: 5,
                name: 'Jean Levi\'s 501',
                price: 85000,
                store: 'Géant Casino',
                category: 'Vêtements',
                description: 'Jean classique coupe droite',
                image: null,
                addedBy: 'demo_user',
                date: new Date().toISOString()
            }
        ];
        this.saveProducts();
    }

    // Utility methods
    formatPrice(price) {
        return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 4 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideInRight 0.3s ease reverse';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }, 4000);
    }

    // Navigation protection
    requireAuth() {
        if (!this.currentUser) {
            this.showNotification('Vous devez être connecté pour accéder à cette page', 'error');
            setTimeout(() => {
                window.location.href = 'auth.html';
            }, 1500);
            return false;
        }
        return true;
    }

    // Image handling
    handleImageUpload(file, callback) {
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                callback(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    }

    // Search and filter
    filterProducts(products, filters) {
        let filtered = [...products];
        
        if (filters.store) {
            filtered = filtered.filter(p => p.store === filters.store);
        }
        
        if (filters.category) {
            filtered = filtered.filter(p => p.category === filters.category);
        }
        
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(searchTerm) ||
                p.description?.toLowerCase().includes(searchTerm) ||
                p.store.toLowerCase().includes(searchTerm)
            );
        }
        
        return filtered;
    }
}

// Utility functions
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

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[0-9\s\-\(\)]{8,}$/;
    return re.test(phone);
}

// Initialize app
const app = new PriceShareApp();
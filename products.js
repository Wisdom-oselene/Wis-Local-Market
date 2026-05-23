/**
 * WisMarket Products Processing Core
 * Manages marketplace views, mutations, sorting, and user purchase simulators.
 */

// Global Seed Array Data Matrix
const DEFAULT_PRODUCTS = [
    {
        id: 'p1',
        title: 'Cyberpunk Asset Kit v2',
        price: 49.00,
        seller: 'Wisdom',
        rating: 4.9,
        desc: 'Premium 3D environment components optimized for next-gen real-time simulation software engines.',
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80',
        likes: 142,
        views: 1024
    },
    {
        id: 'p2',
        title: 'SaaS Dashboard Template',
        price: 89.00,
        seller: 'AlexDev',
        rating: 4.7,
        desc: 'Fully reactive Bootstrap and JavaScript analytical workspace panels for business reporting systems.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80',
        likes: 98,
        views: 640
    },
    {
        id: 'p3',
        title: 'Retro Synthwave Audio Pack',
        price: 19.99,
        seller: 'NeonVibes',
        rating: 5.0,
        desc: 'High-fidelity audio construction tracks loop set ready for atmospheric game design pipelines.',
        image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=500&q=80',
        likes: 210,
        views: 1540
    },
    {
        id: 'p4',
        title: 'AI Neural Texture Generator',
        price: 129.00,
        seller: 'MatrixLabs',
        rating: 4.8,
        desc: 'Standalone algorithmic engine tool to produce seamless 8K resolution textures via offline models.',
        image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=500&q=80',
        likes: 345,
        views: 2890
    },
    {
        id: 'p5',
        title: 'Minimalist Portfolio UI Kit',
        price: 29.00,
        seller: 'FramerPro',
        rating: 4.6,
        desc: 'Sleek, typography-focused layout components for web developers looking to build clean design portfolios.',
        image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=500&q=80',
        likes: 76,
        views: 412
    },
    {
        id: 'p6',
        title: 'GDScript Ultimate Boilerplate',
        price: 34.99,
        seller: 'IndieWis',
        rating: 4.9,
        desc: 'Complete architectural state machines, physics profiles, and UI nodes modularized for game projects.',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=500&q=80',
        likes: 189,
        views: 954
    },
    {
        id: 'p7',
        title: 'Crypto Analytics Interface Panel',
        price: 150.00,
        seller: 'BlockChainSys',
        rating: 4.5,
        desc: 'Premium dark-mode monitoring interface charts designed for secure ledger system operations tracking.',
        image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=500&q=80',
        likes: 112,
        views: 830
    },
    {
        id: 'p8',
        title: 'Cinematic Visual Shader Suite',
        price: 75.00,
        seller: 'VFXVortex',
        rating: 4.9,
        desc: 'Post-processing volumetric lighting shaders and glowing particles arrays designed for high-end digital environments.',
        image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=500&q=80',
        likes: 294,
        views: 1980
    }
];

document.addEventListener('DOMContentLoaded', () => {
    initMarketplace();
});

function initMarketplace() {
    // Enforce dynamic system seed array setup if clean state discovered
    if (!localStorage.getItem('wismarket_products')) {
        WisApp.setStorage('products', DEFAULT_PRODUCTS);
    }

    renderMarketplaceCards();
    setupMarketFilters();
    updateCartIconCounter();
}

function fetchAllMarketProducts() {
    return WisApp.getStorage('products') || [];
}

function renderMarketplaceCards(filterFn = null) {
    const container = document.getElementById('market-products-grid');
    if (!container) return;

    let targetArray = fetchAllMarketProducts();
    if (filterFn) targetArray = targetArray.filter(filterFn);

    if (targetArray.length === 0) {
        container.innerHTML = `<div class="col-12 text-center my-5 text-muted-custom"><i class="fas fa-folder-open fa-3x mb-3"></i><p>No matching marketplace items found.</p></div>`;
        return;
    }

    container.innerHTML = targetArray.map(prod => `
        <div class="col-md-4 col-sm-6 mb-4" data-aos="fade-up">
            <div class="card glass-card h-100 text-main overflow-hidden position-relative">
                <img src="${prod.image || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=500&q=80'}" class="card-img-top" style="height: 200px; object-fit: cover;" alt="${prod.title}">
                <div class="card-body d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="badge bg-purple-glow text-neon small"><i class="fas fa-user me-1"></i>${prod.seller}</span>
                            <span class="text-warning small"><i class="fas fa-star me-1"></i>${prod.rating || '5.0'}</span>
                        </div>
                        <h5 class="card-title fw-bold">${prod.title}</h5>
                        <p class="card-text text-muted-custom small text-truncate-2">${prod.desc}</p>
                    </div>
                    <div class="mt-3">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="fs-4 fw-extrabold text-neon">$${parseFloat(prod.price).toFixed(2)}</span>
                            <button class="btn btn-sm text-main" onclick="actionLikeProduct('${prod.id}')">
                                <i class="far fa-heart text-danger me-1"></i>${prod.likes || 0}
                            </button>
                        </div>
                        <button class="btn btn-neon w-100 btn-sm" onclick="actionAddProductToCart('${prod.id}')">
                            <i class="fas fa-shopping-cart me-2"></i>Add To Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function setupMarketFilters() {
    const search = document.getElementById('market-search-input');
    const sort = document.getElementById('market-sort-select');

    if (!search && !sort) return;

    const runFilters = () => {
        const query = search?.value.toLowerCase().trim() || '';
        const sortVal = sort?.value || 'default';

        renderMarketplaceCards(prod => {
            const matchesSearch = prod.title.toLowerCase().includes(query) || prod.desc.toLowerCase().includes(query);
            return matchesSearch;
        });

        // Handle Sorting array variations post rendering if element present
        if (sortVal !== 'default') {
            let activeArray = fetchAllMarketProducts();
            if (sortVal === 'price-low') activeArray.sort((a, b) => a.price - b.price);
            if (sortVal === 'price-high') activeArray.sort((a, b) => b.price - a.price);
            // Execute filter conditional pass logic block
        }
    };

    search?.addEventListener('input', runFilters);
    sort?.addEventListener('change', runFilters);
}

function actionAddProductToCart(id) {
    let cart = WisApp.getStorage('cart') || [];
    const prods = fetchAllMarketProducts();
    const target = prods.find(p => p.id === id);

    if (target) {
        cart.push(target);
        WisApp.setStorage('cart', cart);
        updateCartIconCounter();
        WisApp.showToast(`${target.title} added to shopping bag.`);
    }
}

function updateCartIconCounter() {
    const badge = document.getElementById('cart-counter-badge');
    if (!badge) return;
    const cart = WisApp.getStorage('cart') || [];
    badge.innerText = cart.length;
}

function actionLikeProduct(id) {
    let prods = fetchAllMarketProducts();
    const index = prods.findIndex(p => p.id === id);
    if (index !== -1) {
        prods[index].likes = (prods[index].likes || 0) + 1;
        WisApp.setStorage('products', prods);
        renderMarketplaceCards();
    }
}

function processCheckoutSimulator() {
    const cart = WisApp.getStorage('cart') || [];
    if (cart.length === 0) {
        WisApp.showToast('Your cart matrix is empty.', 'error');
        return;
    }

    // Clear user session cart array allocations
    localStorage.removeItem('wismarket_cart');
    updateCartIconCounter();

    // Fire analytical dashboard update modifications 
    WisApp.showToast('Payment completed successfully via secure simulation link pipeline!');
    const modalEl = document.getElementById('checkoutModal');
    if (modalEl) {
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal?.hide();
    }
}
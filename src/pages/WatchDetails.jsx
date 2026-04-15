
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function WatchDetails() {
    const navigate = useNavigate();

    useEffect(() => {


        // Load product data from localStorage
        setTimeout(() => {
            const watchData = JSON.parse(localStorage.getItem('selectedWatch'));
            if (!watchData) {
                window.location.href = 'titan-watches-animated.html';
                return;
            }

            document.getElementById('p-name').textContent = watchData.name;
            document.getElementById('p-collection').textContent = watchData.collection;
            document.getElementById('p-sku').textContent = watchData.sku || 'REF: AE-Z700';
            document.getElementById('p-price').textContent = watchData.price.toLocaleString();
            document.getElementById('p-img').src = watchData.image;
            document.getElementById('p-rating').textContent = watchData.rating || '★★★★★';
            if (watchData.description) {
                document.getElementById('p-desc').textContent = watchData.description;
            }
        });

        function navigateToCheckout() {
            window.location.href = 'checkout.html';
        }

        function addToCart() {
            const watchData = JSON.parse(localStorage.getItem('selectedWatch'));
            if (!watchData) return;

            // Get existing cart
            let cartItems = JSON.parse(localStorage.getItem('aeterna_cart')) || [];
            
            // Check if item already exists
            const existingItem = cartItems.find(item => item.name === watchData.name);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cartItems.push({
                    name: watchData.name,
                    price: watchData.price,
                    image: watchData.image,
                    quantity: 1
                });
            }

            // Save back to localStorage
            localStorage.setItem('aeterna_cart', JSON.stringify(cartItems));

            // UI Feedback
            const btn = document.querySelector('.btn-cart');
            const originalText = btn.textContent;
            btn.textContent = 'Added to Cart ✓';
            btn.style.borderColor = '#27AE60';
            btn.style.color = '#27AE60';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.borderColor = '';
                btn.style.color = '';
            }, 2000);
        }
      // Expose to window for inline handlers
      if (typeof showTab !== 'undefined') window.showTab = showTab;
      if (typeof openCart !== 'undefined') window.openCart = openCart;
      if (typeof closeCart !== 'undefined') window.closeCart = closeCart;
      if (typeof removeFromCart !== 'undefined') window.removeFromCart = removeFromCart;
      if (typeof updateQuantity !== 'undefined') window.updateQuantity = updateQuantity;
      if (typeof checkout !== 'undefined') window.checkout = checkout;
      if (typeof subscribe !== 'undefined') window.subscribe = subscribe;
      if (typeof showWatchDetails !== 'undefined') window.showWatchDetails = showWatchDetails;
      if (typeof togglePaymentFields !== 'undefined') window.togglePaymentFields = togglePaymentFields;
      if (typeof navigateToCheckout !== 'undefined') window.navigateToCheckout = navigateToCheckout;
      if (typeof addToCart !== 'undefined') window.addToCart = addToCart;
  
    }, []);

    return (
        <React.Fragment>
            

    <header>
        <a href="titan-watches-animated.html" className="logo">AETE<span>R</span>NA</a>
        <a href="titan-watches-animated.html" className="back-btn">← Back to Collection</a>
    </header>

    <div className="container">
        <div className="product-visuals">
            <div className="main-image-wrap">
                <img id="p-img" src="" alt="Watch" className="product-image" />
            </div>
        </div>

        <div className="product-info">
            <span id="p-collection" className="collection-name">Loading...</span>
            <h1 id="p-name" className="product-name">Masterpiece Timepiece</h1>
            <span id="p-sku" className="sku">REF: AE-0000</span>
            
            <div className="price-tag">
                <span style={{"fontSize":"24px"}}>₹</span>
                <span id="p-price" style={{"color":"var(--gold)","fontSize":"42px"}}>0</span>
            </div>

            <div id="p-rating" className="rating">★★★★★</div>

            <p id="p-desc" className="description">
                Experience the pinnacle of horological excellence. This masterpiece from AETERNA combines centuries-old traditions with cutting-edge innovation. Each timepiece is meticulously crafted by our master watchmakers, ensuring unparalleled precision and timeless elegance.
            </p>

            <div className="specs-grid">
                <div className="spec-item">
                    <div className="spec-icon">⌚</div>
                    <span>Swiss Automatic Movement</span>
                </div>
                <div className="spec-item">
                    <div className="spec-icon">🛡️</div>
                    <span>Sapphire Crystal Glass</span>
                </div>
                <div className="spec-item">
                    <div className="spec-icon">💧</div>
                    <span>50m Water Resistance</span>
                </div>
                <div className="spec-item">
                    <div className="spec-icon">🔋</div>
                    <span>72h Power Reserve</span>
                </div>
            </div>

            <div className="ctas">
                <button className="btn btn-buy" onClick={(e) => { window.navigateToCheckout() }}>Buy Now</button>
                <button className="btn btn-cart" onClick={(e) => { window.addToCart() }}>Add to Cart</button>
            </div>
        </div>
    </div>

    <footer>
        <div className="footer-logo">AETERNA</div>
        <p style={{"color":"var(--muted={true})","fontSize":"11px","letterSpacing":"2px","textTransform":"uppercase"}}>© 2026 AETERNA Luxury Group. All Rights Reserved.</p>
    </footer>

    

        </React.Fragment>
    );
}

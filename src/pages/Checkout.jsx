
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
    const navigate = useNavigate();

    useEffect(() => {


        function togglePaymentFields() {
            const onlineFields = document.getElementById('online-fields');
            const isOnline = document.getElementById('pay-online').checked;
            
            if (isOnline) {
                onlineFields.style.opacity = '1';
                onlineFields.style.pointerEvents = 'auto';
                onlineFields.style.display = 'grid';
                document.getElementById('card-num').setAttribute('required', '');
                document.getElementById('card-date').setAttribute('required', '');
                document.getElementById('card-cvv').setAttribute('required', '');
            } else {
                onlineFields.style.opacity = '0';
                onlineFields.style.pointerEvents = 'none';
                onlineFields.style.display = 'none';
                document.getElementById('card-num').removeAttribute('required');
                document.getElementById('card-date').removeAttribute('required');
                document.getElementById('card-cvv').removeAttribute('required');
            }
        }

        setTimeout(() => {
            // Initial call to set state
            togglePaymentFields();
            
            // Check full cart first
            let cartItems = JSON.parse(localStorage.getItem('aeterna_cart')) || [];
            const summary = document.getElementById('summary-items');
            let total = 0;
            let html = '';

            if (cartItems.length > 0) {
                cartItems.forEach(item => {
                    const itemTotal = item.price * item.quantity;
                    total += itemTotal;
                    html += `
                        <div class="summary-item">
                            <span>${item.name} (x${item.quantity})</span>
                            <span>₹${itemTotal.toLocaleString()}</span>
                        </div>
                    `;
                });
            } else {
                // Fallback to single 'Buy Now' watch
                const watchData = JSON.parse(localStorage.getItem('selectedWatch'));
                if (watchData) {
                    total = watchData.price;
                    html = `
                        <div class="summary-item">
                            <span>${watchData.name}</span>
                            <span>₹${watchData.price.toLocaleString()}</span>
                        </div>
                    `;
                } else {
                    window.location.href = 'titan-watches-animated.html';
                    return;
                }
            }

            html += `
                <div class="summary-item">
                    <span>Precision Insurance</span>
                    <span style="color: #27AE60;">Included</span>
                </div>
            `;
            
            summary.innerHTML = html;
            document.getElementById('final-total').textContent = '₹' + total.toLocaleString();
        });

        document.getElementById('checkout-form').addEventListener('submit', (e) => {
            e.preventDefault();
            document.getElementById('success-overlay').classList.add('visible');
            // Clear cart upon successful order
            localStorage.removeItem('aeterna_cart');
        });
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
    </header>

    <div className="container">
        <h1 className="checkout-title">Complete Your Excellence</h1>

        <div className="order-summary">
            <span className="section-header">Order Summary</span>
            <div id="summary-items">
                {/*  Summary items here  */}
            </div>
            <div className="summary-total">Total: <span id="final-total">₹0</span></div>
        </div>

        <form id="checkout-form">
            <span className="section-header">Personal Information</span>
            <div className="checkout-grid">
                <div className="form-group">
                    <label>First Name</label>
                    <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" placeholder="Your Surname" required />
                </div>
                <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="email@example.com" required />
                </div>
                <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="+91 XXXX XXX XXX" required />
                </div>
                <div className="form-group full">
                    <label>Shipping Address</label>
                    <textarea placeholder="Street, City, State, ZIP Code" required></textarea>
                </div>
            </div>

            <span className="section-header">Select Payment Method</span>
            <div className="checkout-grid payment-methods">
                <div className="payment-option-card">
                    <input type="radio" id="pay-online" name="payment-method" value="online" checked onChange={(e) => { window.togglePaymentFields() }} />
                    <label htmlFor="pay-online" className="payment-label">
                        <div className="pay-icon">💳</div>
                        <div className="pay-text">
                            <strong>Pay Online</strong>
                            <span>Credit / Debit / UPI</span>
                        </div>
                    </label>
                </div>
                <div className="payment-option-card">
                    <input type="radio" id="pay-cod" name="payment-method" value="cod" onChange={(e) => { window.togglePaymentFields() }} />
                    <label htmlFor="pay-cod" className="payment-label">
                        <div className="pay-icon">🚚</div>
                        <div className="pay-text">
                            <strong>Cash on Delivery</strong>
                            <span>Pay at your Doorstep</span>
                        </div>
                    </label>
                </div>
            </div>

            {/*  Online Payment Specific Fields  */}
            <div id="online-fields" className="checkout-grid payment-detail-fields">
                <span className="section-header" style={{"gridColumn":"span 2"}}>Card Information</span>
                <div className="form-group full">
                    <label>Card Number</label>
                    <input type="text" placeholder="XXXX XXXX XXXX XXXX" id="card-num" />
                </div>
                <div className="form-group">
                    <label>Expiry Date</label>
                    <input type="text" placeholder="MM / YY" id="card-date" />
                </div>
                <div className="form-group">
                    <label>CVV</label>
                    <input type="password" placeholder="***" id="card-cvv" />
                </div>
            </div>

            <button type="submit" className="btn-order">Confirm Order</button>
        </form>
    </div>

    {/*  Success Modal  */}
    <div id="success-overlay" className="success-overlay">
        <div className="success-icon">✓</div>
        <h2 style={{"fontFamily":"'Cormorant Garamond', serif","fontSize":"42px","marginBottom":"15px"}}>Order Placed</h2>
        <p style={{"color":"var(--muted={true})","textAlign":"center","maxWidth":"400px","marginBottom":"40px"}}>Your masterpiece is being prepared. Our concierge will contact you shortly to confirm the delivery details.</p>
        <button className="btn-order" style={{"width":"auto","padding":"15px 40px"}} onClick={(e) => { window.location.href='titan-watches-animated.html' }}>Return to Boutique</button>
    </div>

    

        </React.Fragment>
    );
}

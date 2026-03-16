import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { clearCart } from "../store/slices/cartSlice";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";

export const Checkout = () => {
    const { items } = useSelector((state) => state.cart);
    const { isLoggedIn, user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    if (!isLoggedIn) {
        toast.warn("Please login to proceed with checkout.");
        return <Navigate to="/login" />;
    }

    if (items.length === 0 && !isSuccess) {
        return <Navigate to="/service" />;
    }

    const subtotal = items.reduce((acc, item) => {
        const priceStr = String(item.price).replace("$", "");
        const price = priceStr === "Free" ? 0 : parseFloat(priceStr) || 0;
        return acc + price * item.quantity;
    }, 0);

    const discount = subtotal >= 150 ? subtotal * 0.1 : 0;
    const total = subtotal - discount;

    const handlePlaceOrder = async () => {
        setIsProcessing(true);
        try {
            const token = localStorage.getItem("token");
            const response = await fetch("http://localhost:5000/api/order/place", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    items: items.map(item => ({
                        title: item.title,
                        price: item.price,
                        quantity: item.quantity,
                        image: item.image
                    })),
                    subtotal,
                    discount,
                    total
                })
            });

            const data = await response.json();

            if (response.ok) {
                setIsSuccess(true);
                dispatch(clearCart());
                toast.success("Order placed successfully! 🎉");
            } else {
                toast.error(data.message || "Failed to place order");
            }
        } catch (error) {
            console.error("Checkout error:", error);
            toast.error("Connection error. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    if (isSuccess) {
        return (
            <section className="section-checkout">
                <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="success-card-ultra"
                        style={{ textAlign: 'center', background: 'var(--white)', padding: '6rem', borderRadius: '4rem', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', border: '1px solid var(--border)', maxWidth: '50rem' }}
                    >
                        <div style={{ fontSize: '8rem', marginBottom: '2rem' }}>🏆</div>
                        <h1 style={{ fontSize: '3.6rem', marginBottom: '1.2rem' }}>Order Confirmed!</h1>
                        <p style={{ fontSize: '1.8rem', color: 'var(--text-muted)', marginBottom: '3.2rem' }}>Your premium transformation has started. Check your dashboard for access.</p>
                        <button className="btn btn-primary" onClick={() => navigate("/")}>Back to Home</button>
                    </motion.div>
                </div>
            </section>
        );
    }

    return (
        <section className="section-checkout">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="checkout-container-ultra"
                >
                    <div className="checkout-main">
                        <header className="checkout-header-v4">
                            <h1>Secure <span>Checkout</span></h1>
                            <p>Complete your enrollment in elite education</p>
                        </header>

                        <div className="checkout-sections-v4">
                            {/* Step 1: Info */}
                            <div className="checkout-card-v4">
                                <div className="card-header-v4">
                                    <span className="step-num">1</span>
                                    <h3>Student Information</h3>
                                </div>
                                <div className="card-body-v4">
                                    <div className="user-info-row">
                                        <div className="info-group">
                                            <label>Name</label>
                                            <p>{user.username}</p>
                                        </div>
                                        <div className="info-group">
                                            <label>Email</label>
                                            <p>{user.email}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Step 2: Payment Mockup */}
                            <div className="checkout-card-v4">
                                <div className="card-header-v4">
                                    <span className="step-num">2</span>
                                    <h3>Payment Method</h3>
                                </div>
                                <div className="card-body-v4">
                                    <div className="payment-mockup">
                                        <div className="card-face">
                                            <div className="chip"></div>
                                            <div className="card-number">**** **** **** 4242</div>
                                            <div className="card-bottom">
                                                <span>{user.username.toUpperCase()}</span>
                                                <span>12/28</span>
                                            </div>
                                        </div>
                                        <div className="payment-options">
                                            <label className="radio-container">
                                                <input type="radio" name="payment" defaultChecked />
                                                <span className="checkmark"></span>
                                                Saved Credit Card
                                            </label>
                                            <label className="radio-container">
                                                <input type="radio" name="payment" />
                                                <span className="checkmark"></span>
                                                PayPal / Crypto
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Order Summary */}
                    <aside className="checkout-sidebar-v4">
                        <div className="order-summary-ultra">
                            <h3>Order Summary</h3>
                            <div className="order-items-scroll">
                                {items.map((item) => (
                                    <div key={item.title} className="summary-item-v4">
                                        <img src={item.image} alt={item.title} />
                                        <div className="sum-meta">
                                            <h4>{item.title}</h4>
                                            <p>{item.quantity} x {item.price}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="summary-calculations">
                                <div className="sum-row">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="sum-row discount">
                                        <span>10% Discount Applied</span>
                                        <span>-${discount.toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="sum-row total">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                className={`place-order-btn ${isProcessing ? 'processing' : ''}`}
                                onClick={handlePlaceOrder}
                                disabled={isProcessing}
                            >
                                {isProcessing ? (
                                    <span className="loader-v4"></span>
                                ) : (
                                    <>Place Secure Order <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14m-7-7l7 7-7 7"></path></svg></>
                                )}
                            </button>
                            <p className="secure-text">🔒 Encrypted by EducationHub Security</p>
                        </div>
                    </aside>
                </motion.div>
            </div>
        </section>
    );
};

import { motion, AnimatePresence } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { toggleCart, removeFromCart, updateQuantity } from "../store/slices/cartSlice";
import { NavLink, useNavigate } from "react-router-dom";

const CartSidebar = () => {
    const { items, isCartOpen } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const subtotal = items.reduce((acc, item) => {
        const priceStr = String(item.price).replace("$", "");
        const price = priceStr === "Free" ? 0 : parseFloat(priceStr) || 0;
        return acc + price * item.quantity;
    }, 0);

    const discountThreshold = 150;
    const progress = Math.min((subtotal / discountThreshold) * 100, 100);
    const remainingForDiscount = Math.max(discountThreshold - subtotal, 0);

    return (
        <AnimatePresence>
            {isCartOpen && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 3000 }}>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => dispatch(toggleCart())}
                        className="cart-backdrop"
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="cart-sidebar"
                        style={{ position: 'fixed', top: 0, right: 0, height: '100vh', width: '100%', maxWidth: '50rem', background: 'var(--bg-primary)', zIndex: 3001, display: 'flex', flexDirection: 'column', boxShadow: '-20px 0 50px rgba(0,0,0,0.2)' }}
                    >
                        <div className="cart-header">
                            <div className="header-title">
                                <h2>Elite Cart</h2>
                                <span>{items.reduce((acc, i) => acc + i.quantity, 0)} Items Selected</span>
                            </div>
                            <button className="close-btn" onClick={() => dispatch(toggleCart())} style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '50%', border: 'none', cursor: 'pointer' }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '2rem' }}><path d="M18 6L6 18M6 6l12 12"></path></svg>
                            </button>
                        </div>

                        <div className="cart-items" style={{ flex: 1, overflowY: 'auto', padding: '2rem 4rem' }}>
                            <AnimatePresence mode="popLayout">
                                {items.length === 0 ? (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="empty-results-ultra"
                                    >
                                        <div className="empty-illustration">🛍️</div>
                                        <h3>Cart is empty</h3>
                                        <p>Your premium selection will appear here.</p>
                                        <NavLink to="/service" className="ultra-checkout-btn" onClick={() => dispatch(toggleCart())} style={{ marginTop: '3.2rem', textDecoration: 'none' }}>
                                            Start Shopping
                                        </NavLink>
                                    </motion.div>
                                ) : (
                                    items.map((item) => (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, x: 50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 50 }}
                                            key={item.title}
                                            className="cart-item-ultra"
                                        >
                                            <div className="item-img">
                                                <img src={item.image} alt={item.title} />
                                            </div>
                                            <div className="item-meta-ultra">
                                                <header>
                                                    <h4>{item.title}</h4>
                                                    <button className="remove-v3" onClick={() => dispatch(removeFromCart(item.title))}>
                                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"></path></svg>
                                                    </button>
                                                </header>
                                                <p className="ultra-price">{item.price}</p>
                                                <footer>
                                                    <div className="quantity-controller">
                                                        <button onClick={() => dispatch(updateQuantity({ title: item.title, amount: -1 }))}>-</button>
                                                        <span>{item.quantity}</span>
                                                        <button onClick={() => dispatch(updateQuantity({ title: item.title, amount: 1 }))}>+</button>
                                                    </div>
                                                    <span className="item-total-ultra">
                                                        ${((String(item.price).replace("$", "") === "Free" ? 0 : parseFloat(String(item.price).replace("$", ""))) * item.quantity).toFixed(2)}
                                                    </span>
                                                </footer>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </AnimatePresence>
                        </div>

                        {items.length > 0 && (
                            <div className="cart-summary-ultra">
                                <div className="discount-progress">
                                    <div className="progress-text">
                                        {remainingForDiscount > 0 ? (
                                            <>Add <span>${remainingForDiscount.toFixed(2)}</span> more for 10% Discount</>
                                        ) : (
                                            <>🎉 <span>10% Discount Applied!</span></>
                                        )}
                                    </div>
                                    <div className="bar-bg">
                                        <div className="bar-fill" style={{ width: `${progress}%` }}></div>
                                    </div>
                                </div>

                                <div className="summary-rows">
                                    <div className="row">
                                        <span>Subtotal</span>
                                        <span>${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="row">
                                        <span>Discount</span>
                                        <span>{progress >= 100 ? '-$' + (subtotal * 0.1).toFixed(2) : '$0.00'}</span>
                                    </div>
                                    <div className="row grand-total">
                                        <span>Grand Total</span>
                                        <span>${(progress >= 100 ? subtotal * 0.9 : subtotal).toFixed(2)}</span>
                                    </div>
                                </div>

                                <button
                                    className="ultra-checkout-btn"
                                    onClick={() => {
                                        dispatch(toggleCart());
                                        navigate("/checkout");
                                    }}
                                >
                                    Proceed to Secure Checkout
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ marginLeft: '1.2rem', width: '2rem' }}><path d="M5 12h14m-7-7l7 7-7 7"></path></svg>
                                </button>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default CartSidebar;

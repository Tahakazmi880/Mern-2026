import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useTheme } from "../store/ThemeContext";
import { logout } from "../store/slices/authSlice";
import { toggleCart } from "../store/slices/cartSlice";
import { toast } from "react-toastify";
import "../Components/Navbar.css";

export const Navbar = () => {
    const [mobileMenu, setMobileMenu] = useState(false);
    const { isDark, toggleTheme } = useTheme();
    const { isLoggedIn, user } = useSelector((state) => state.auth);
    const { items } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
        toast.info("Logged out successfully.");
        setMobileMenu(false);
    };

    return (
        <header className="section-navbar">
            <div className="container">
                <div className="navbar-brand">
                    <NavLink to="/">
                        EDUCATION<span>HUB</span>
                    </NavLink>
                </div>

                <nav className={mobileMenu ? "mobile-menu" : ""}>
                    <ul>
                        <li><NavLink to="/" onClick={() => setMobileMenu(false)}>Home</NavLink></li>
                        <li><NavLink to="/about" onClick={() => setMobileMenu(false)}>About</NavLink></li>
                        <li><NavLink to="/service" onClick={() => setMobileMenu(false)}>Services</NavLink></li>
                        <li><NavLink to="/contact" onClick={() => setMobileMenu(false)}>Contact</NavLink></li>

                        <li className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
                            {isDark ? (
                                <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.415 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" fillRule="evenodd" clipRule="evenodd"></path></svg>
                            ) : (
                                <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path></svg>
                            )}
                        </li>

                        <li className="cart-link" onClick={() => dispatch(toggleCart())} style={{ cursor: 'pointer' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg style={{ width: '2.4rem' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 01-8 0"></path></svg>
                                <span className="cart-count" style={{ background: 'var(--brand-primary)', color: 'white', padding: '0.2rem 0.8rem', borderRadius: '50%', fontSize: '1.2rem' }}>
                                    {items.reduce((acc, item) => acc + item.quantity, 0)}
                                </span>
                            </div>
                        </li>

                        {isLoggedIn ? (
                            <>
                                <li className="user-name" style={{ fontSize: '1.4rem', fontWeight: '700' }}>Hi, {user.username}</li>
                                <li><button className="btn btn-secondary" onClick={handleLogout}>Logout</button></li>
                            </>
                        ) : (
                            <>
                                <li><NavLink to="/register" className="btn btn-secondary" onClick={() => setMobileMenu(false)}>Register</NavLink></li>
                                <li><NavLink to="/login" className="btn btn-primary" onClick={() => setMobileMenu(false)}>Login</NavLink></li>
                            </>
                        )}
                    </ul>
                </nav>

                <div className="hamburger" onClick={() => setMobileMenu(!mobileMenu)} style={{ display: 'none' }}>
                    {mobileMenu ? (
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '3rem' }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    ) : (
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '3rem' }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                    )}
                </div>
            </div>
        </header>
    );
};
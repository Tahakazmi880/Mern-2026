import { NavLink } from "react-router-dom";

export const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="grid grid-three-cols">
                    <div className="footer-col" style={{ textAlign: "left" }}>
                        <h3>EDUCATION<span>HUB</span></h3>
                        <p style={{ color: "var(--para-color)", fontSize: "1.6rem", marginTop: "1rem" }}>Empowering minds through quality education and expert mentorship. Join us to transform your future.</p>
                    </div>
                    <div className="footer-col">
                        <h3 style={{ marginBottom: "1.5rem" }}>Quick Links</h3>
                        <ul style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <li><NavLink to="/">Home</NavLink></li>
                            <li><NavLink to="/about">About</NavLink></li>
                            <li><NavLink to="/service">Services</NavLink></li>
                            <li><NavLink to="/contact">Contact</NavLink></li>
                        </ul>
                    </div>
                    <div className="footer-col" style={{ textAlign: "right" }}>
                        <h3 style={{ marginBottom: "1.5rem" }}>Support</h3>
                        <ul style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms of Use</a></li>
                        </ul>
                    </div>
                </div>
                <hr style={{ margin: "4rem 0", opacity: "0.1", border: "0", height: "1px", background: "currentColor" }} />
                <p style={{ textAlign: "center" }}>&copy; {new Date().getFullYear()} EDUCATION HUB. All rights reserved.</p>
            </div>
        </footer>
    );
};

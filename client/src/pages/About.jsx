import { NavLink } from "react-router-dom";

export const About = () => {
    return (
        <main>
            <section className="section-hero" style={{ padding: '8.4rem 0' }}>
                <div className="container grid grid-two-cols" style={{ alignItems: 'center' }}>
                    <div className="hero-content">
                        <p style={{ fontWeight: '700', color: 'var(--brand-primary)', textTransform: 'uppercase', marginBottom: '1rem' }}>Welcome to our professional platform</p>
                        <h1 style={{ fontSize: '6.4rem', marginBottom: '2.4rem' }}>Why Choose <span>Education Hub?</span></h1>
                        <p style={{ fontSize: '1.8rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>We provide a comprehensive ecosystem for learners to thrive. Our courses are crafted by industry professionals with decades of experience.</p>

                        <div style={{ marginBottom: '3.2rem', display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>
                            <p style={{ fontSize: '1.6rem', color: 'var(--text-main)' }}><strong>✓ Expert Mentorship:</strong> Direct access to experts who guide you.</p>
                            <p style={{ fontSize: '1.6rem', color: 'var(--text-main)' }}><strong>✓ Interactive Learning:</strong> Real-world projects for your portfolio.</p>
                            <p style={{ fontSize: '1.6rem', color: 'var(--text-main)' }}><strong>✓ Global Community:</strong> Connect and grow with peers worldwide.</p>
                        </div>

                        <div className="btn-group" style={{ display: 'flex', gap: '2rem' }}>
                            <NavLink to="/contact" className="btn btn-primary">Connect Now</NavLink>
                            <NavLink to="/service" className="btn btn-secondary">Explore Services</NavLink>
                        </div>
                    </div>
                    <div className="hero-image">
                        <img
                            src="/src/assets/images/about.png"
                            alt="Our Team"
                            width="500"
                            height="600"
                        />
                    </div>
                </div>
            </section>
        </main>
    );
};
import { NavLink } from "react-router-dom";
import { useCountUp } from "../hooks/useCountUp";

export const Home = () => {
    const { count: registeredUsers, elementRef: usersRef } = useCountUp(50);
    const { count: coursesCount, elementRef: coursesRef } = useCountUp(100);
    const { count: expertsCount, elementRef: expertsRef } = useCountUp(250);
    const { count: satisfactionRate, elementRef: satisfactionRef } = useCountUp(650);

    return (
        <>
            <main>
                <section className="section-hero">
                    <div className="container grid grid-two-cols">
                        <div className="hero-content">
                            <p>Global leader in IT training</p>
                            <h1>Empower Your Future With <span>Education Hub</span></h1>
                            <p>Explore a world of knowledge with industry-leading courses designed to take your career to the next level. Join thousands of students mastering modern technologies today.</p>
                            <div className="btn-group" style={{ display: 'flex', gap: '2rem' }}>
                                <NavLink to="/contact" className="btn btn-primary">Connect Now</NavLink>
                                <NavLink to="/service" className="btn btn-secondary">Explore Courses</NavLink>
                            </div>
                        </div>

                        <div className="hero-image">
                            <img
                                src="/src/assets/images/home.png"
                                alt="Modern Learning"
                                width="500"
                                height="600"
                            />
                        </div>
                    </div>
                </section>
            </main>

            <section className="section-analytics">
                <div className="container grid grid-four-cols">
                    <div className="div1" ref={usersRef}>
                        <h2>{registeredUsers}+</h2>
                        <p>Certified Teachers</p>
                    </div>
                    <div className="div1" ref={coursesRef}>
                        <h2>{coursesCount}+</h2>
                        <p>Active Courses</p>
                    </div>
                    <div className="div1" ref={expertsRef}>
                        <h2>{expertsCount}+</h2>
                        <p>Well-known Experts</p>
                    </div>
                    <div className="div1" ref={satisfactionRef}>
                        <h2>{satisfactionRate}+</h2>
                        <p>Students Placed</p>
                    </div>
                </div>
            </section>

            <section className="section-hero">
                <div className="container grid grid-two-cols">
                    <div className="hero-image">
                        <img
                            src="/src/assets/images/design.png"
                            alt="Innovate"
                            width="500"
                            height="600"
                        />
                    </div>

                    <div className="hero-content">
                        <p>Your success journey starts here</p>
                        <h1>Ready to Transform <span>Your Career?</span></h1>
                        <p>Get access to exclusive content, expert mentorship, and a community dedicated to your growth. Start your journey with Education Hub today.</p>
                        <div className="btn-group" style={{ display: 'flex', gap: '2rem' }}>
                            <NavLink to="/contact" className="btn btn-primary">Get Started</NavLink>
                            <NavLink to="/about" className="btn btn-secondary">Learn More</NavLink>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

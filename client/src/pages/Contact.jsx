import { useNavigate } from "react-router-dom";
import { useForm } from "../hooks/useForm";
import { toast } from "react-toastify";

export const Contact = () => {
    const navigate = useNavigate();
    const { values, handleChange } = useForm({
        username: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (values.username && values.email && values.message) {
            toast.success("Message sent! We will get back to you soon.");
            navigate("/");
        } else {
            toast.error("Please fill in all fields.");
        }
    };

    return (
        <section className="section-contact" style={{ padding: '8.4rem 0' }}>
            <div className="container">
                <h1 className="main-heading" style={{ textAlign: 'center', marginBottom: '4.8rem' }}>Get In Touch</h1>
            </div>

            <div className="container grid grid-two-cols" style={{ alignItems: 'center' }}>
                <div className="contact-image">
                    <img src="/src/assets/images/support.png" alt="Support" width="500" height="500" />
                </div>

                <div className="section-form">
                    <form onSubmit={handleSubmit}>
                        <div className="form-control">
                            <label htmlFor="username">Name</label>
                            <input
                                type="text"
                                name="username"
                                placeholder="Your full name"
                                id="username"
                                required
                                autoComplete="off"
                                value={values.username}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-control">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email address"
                                id="email"
                                required
                                autoComplete="off"
                                value={values.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-control">
                            <label htmlFor="message">Message</label>
                            <textarea
                                name="message"
                                id="message"
                                placeholder="How can we help?"
                                required
                                autoComplete="off"
                                value={values.message}
                                onChange={handleChange}
                                rows="6"
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary btn-submit" style={{ width: '100%', marginTop: '2rem' }}>
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

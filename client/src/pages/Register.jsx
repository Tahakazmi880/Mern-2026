import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "../hooks/useForm";
import { setUser } from "../store/slices/authSlice";
import { toast } from "react-toastify";

export const Register = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { values, handleChange } = useForm({
        username: "",
        email: "",
        phone: "",
        password: "",
    });

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
            });

            const data = await response.json();

            if (response.ok) {
                dispatch(setUser({ user: data.user, token: data.token }));
                toast.success(`Welcome, ${values.username}! Redirecting...`, {
                    position: "top-center",
                    autoClose: 1500,
                });
                setTimeout(() => navigate("/"), 1500);
            } else {
                toast.error(data.extraDetails ? data.extraDetails : data.message);
            }
        } catch (error) {
            toast.error("Registration failed. Please try again.");
        }
    };

    return (
        <section className="section-registration">
            <div className="container grid grid-two-cols">
                <div className="registration-image">
                    <img src="/src/assets/images/register.png" alt="Registration" width="500" height="500" />
                </div>

                <div className="registration-form">
                    <h1 className="main-heading">User Registration</h1>
                    <form onSubmit={handleRegister}>
                        <div className="form-control">
                            <label htmlFor="username">Username</label>
                            <input
                                type="text"
                                name="username"
                                placeholder="Enter your username"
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
                                placeholder="Enter your email"
                                id="email"
                                required
                                autoComplete="off"
                                value={values.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-control">
                            <label htmlFor="phone">Phone</label>
                            <input
                                type="number"
                                name="phone"
                                placeholder="Enter your phone number"
                                id="phone"
                                required
                                autoComplete="off"
                                value={values.phone}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-control">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                id="password"
                                required
                                autoComplete="off"
                                value={values.password}
                                onChange={handleChange}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary btn-submit" style={{ width: '100%', marginTop: '2rem' }}>
                            Register Now
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

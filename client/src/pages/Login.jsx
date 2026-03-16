import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../store/slices/authSlice";
import { toast } from "react-toastify";
import { useForm } from "../hooks/useForm";

export const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { values, handleChange } = useForm({
        email: "",
        password: "",
    });

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
            });

            const data = await response.json();

            if (response.ok) {
                dispatch(setUser({ user: data.user, token: data.token }));
                toast.success("Login Successful! Welcome back.");
                navigate("/");
            } else {
                toast.error(data.extraDetails ? data.extraDetails : data.message);
            }
        } catch (error) {
            toast.error("Server connection failed. Is the server running?");
        }
    };

    return (
        <section className="section-registration">
            <div className="container grid grid-two-cols">
                <div className="registration-image">
                    <img src="/src/assets/images/login.png" alt="Login" width="500" height="500" />
                </div>

                <div className="registration-form">
                    <h1 className="main-heading">User Login</h1>
                    <form onSubmit={handleLogin}>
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
                            Login Now
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

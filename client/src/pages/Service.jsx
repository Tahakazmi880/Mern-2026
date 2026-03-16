import { useState, useMemo, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/slices/cartSlice";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = ["All", "Development", "Marketing", "Design", "Data Science", "Security", "Cloud"];

export const Service = () => {
    const [services, setServices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [sortBy, setSortBy] = useState("default");
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/data/service");
                const data = await response.json();
                if (response.ok) {
                    setServices(data.msg || []);
                }
            } catch (error) {
                console.error("Error fetching services:", error);
                toast.error("Failed to load ultra services.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchServices();
    }, []);

    const filteredAndSortedServices = useMemo(() => {
        if (!services) return [];
        let result = services.filter((service) => {
            const matchesSearch = service.title?.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === "All" || service.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });

        if (sortBy === "price-high") {
            result.sort((a, b) => {
                const pA = a.price === "Free" ? 0 : parseFloat(String(a.price).replace("$", ""));
                const pB = b.price === "Free" ? 0 : parseFloat(String(b.price).replace("$", ""));
                return pB - pA;
            });
        } else if (sortBy === "price-low") {
            result.sort((a, b) => {
                const pA = a.price === "Free" ? 0 : parseFloat(String(a.price).replace("$", ""));
                const pB = b.price === "Free" ? 0 : parseFloat(String(b.price).replace("$", ""));
                return pA - pB;
            });
        } else if (sortBy === "name") {
            result.sort((a, b) => a.title.localeCompare(b.title));
        }

        return result;
    }, [services, searchTerm, selectedCategory, sortBy]);

    const handleAddToCart = (service) => {
        dispatch(addToCart(service));
        toast.success(`${service.title} added to cart!`, {
            position: "bottom-right",
            autoClose: 2000,
            theme: "dark"
        });
    };

    return (
        <section className="section-services">
            <div className="container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ color: 'var(--brand-primary)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1.2rem' }}
                >
                    Elite Marketplace
                </motion.p>
                <motion.h1
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="main-heading"
                    style={{ fontSize: '5.2rem' }}
                >
                    Premium <span>Education</span> Services
                </motion.h1>

                <div className="marketplace-controls">
                    <div className="search-box-ultra">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                        <input
                            type="text"
                            placeholder="Find your next skill..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="filter-sort-row">
                        <div className="category-filters">
                            {CATEGORIES.map((cat) => (
                                <button
                                    key={cat}
                                    className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <div className="sort-dropdown">
                            <label>Sort By:</label>
                            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                                <option value="default">Default</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="name">Name: A-Z</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <motion.div
                    layout
                    className="grid grid-three-cols"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredAndSortedServices.length > 0 ? (
                            filteredAndSortedServices.map((curElem, index) => {
                                const { title, description, image, price, badge } = curElem;

                                return (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.4 }}
                                        className="card-ultra"
                                        key={title}
                                    >
                                        <div className="card-media">
                                            <img src={image} alt={title} />
                                            {badge && <span className="ultra-badge">{badge}</span>}
                                            <div className="media-overlay">
                                                <button className="view-details-btn">View Details</button>
                                            </div>
                                        </div>

                                        <div className="card-content-ultra">
                                            <div className="content-header">
                                                <span className="cat-label">{curElem.category}</span>
                                                <span className="price-tag-ultra">{price}</span>
                                            </div>
                                            <h3>{title}</h3>
                                            <p>{description}</p>
                                            <div className="card-actions-ultra">
                                                <button className="ultra-cart-btn" onClick={() => handleAddToCart(curElem)}>
                                                    <span>Add to Cart</span>
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14"></path></svg>
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="empty-results-ultra"
                                style={{ gridColumn: '1 / -1' }}
                            >
                                <div className="empty-illustration">📭</div>
                                <h3>No services found in this category</h3>
                                <p>Try adjusting your search or category filters.</p>
                                <button className="btn btn-secondary" onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}>Reset Filters</button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

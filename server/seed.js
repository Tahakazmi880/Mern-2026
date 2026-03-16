require("dotenv").config();
const mongoose = require("mongoose");
const Service = require("./models/service-model");

const services = [
    { title: "Web Development", category: "Development", description: "Learn to build modern, responsive websites with the latest technologies.", image: "/src/assets/images/webdev.png", price: "$49.99", badge: "Hot" },
    { title: "Digital Marketing", category: "Marketing", description: "Master SEO, SEM, and social media strategies to grow businesses.", image: "/src/assets/images/seo.png", price: "$39.99", badge: "New" },
    { title: "UI/UX Design", category: "Design", description: "Design intuitive and beautiful user interfaces that users love.", image: "/src/assets/images/design.png", price: "$29.99", badge: "" },
    { title: "Data Science", category: "Data Science", description: "Analyze complex data and gain insights using Python and AI.", image: "/src/assets/images/ai.png", price: "$59.99", badge: "Advance" },
    { title: "E-commerce", category: "Development", description: "Build and manage professional online stores from scratch.", image: "/src/assets/images/ecom.png", price: "$44.99", badge: "" },
    { title: "Technical Support", category: "Support", description: "Get the help you need to master technical skills and tools.", image: "/src/assets/images/support.png", price: "Free", badge: "" },
    { title: "Cyber Security", category: "Security", description: "Protect digital assets and learn advanced network security.", image: "/src/assets/images/register.png", price: "$54.99", badge: "Must Learn" },
    { title: "Cloud Computing", category: "Cloud", description: "Master AWS, Azure, and cloud infrastructure management.", image: "/src/assets/images/about.png", price: "$49.99", badge: "" },
    { title: "Mobile App Dev", category: "Development", description: "Create stunning iOS and Android apps using React Native.", image: "/src/assets/images/login.png", price: "$59.99", badge: "Popular" },
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.mongodb_uri);
        console.log("Connected to MongoDB for seeding...");

        await Service.deleteMany({});
        console.log("Old services cleared.");

        await Service.insertMany(services);
        console.log("Premium services seeded successfully! 🚀");

        process.exit();
    } catch (err) {
        console.error("Seeding failed:", err);
        process.exit(1);
    }
};

seedDB();

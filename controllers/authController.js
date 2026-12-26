
import User from "../models/userModel.js";

// Show Signup Page
export const showSignup = (req, res) => {
    res.render("signup", {
        title: "Create Account"
    });
};

// Signup Controller
export const signup = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        // Check empty fields
        if (!name || !email || !password) {
            return res.status(400).send("All fields are required");
        }

        // Check password length
        if (password.length < 8) {
            return res.status(400).send(
                "Password must be at least 8 characters"
            );
        }

        // Check existing user
        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).send("Email already registered");
        }

        // Create new user
        const newUser = new User({
            name,
            email,
            password
        });

        // Save user in MongoDB
        await newUser.save();

        return res.status(201).send(
            "Signup successful! User created."
        );

    } catch (error) {
        next(error);
    }
};

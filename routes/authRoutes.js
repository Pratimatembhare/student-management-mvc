
import express from "express";

import {

    signup,

    showSignup
    
} from "../controllers/authController.js";



const router = express.Router();

// Show Signup Page
router.get("/signup", showSignup);

// Handle Signup Form
router.post("/signup", signup);

export default router;

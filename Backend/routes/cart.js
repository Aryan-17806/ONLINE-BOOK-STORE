const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const User = require("../models/users");
const { authenticateToken } = require("./userAuth");

router.put("/addToCart", authenticateToken, async (req, res) => {
    try {
        const { bookid, id } = req.headers;

        if (!id || !bookid || !mongoose.isValidObjectId(id) || !mongoose.isValidObjectId(bookid)) {
            return res.status(400).json({ message: "Valid user id and book id are required" });
        }

        const userData = await User.findById(id);

        if (!userData) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isBookInCart = userData.cart.some(
            (item) => item.toString() === bookid
        );

        if (isBookInCart) {
            return res.status(200).json({
                message: "Book is already in cart"
            });
        }

        await User.findByIdAndUpdate(id, {
            $push: { cart: bookid }
        });

        res.status(200).json({
            message: "Book added to cart successfully"
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.put("/removeFromCart", authenticateToken, async (req, res) => {
    try {
        const { bookid, id } = req.headers;

        if (!id || !bookid || !mongoose.isValidObjectId(id) || !mongoose.isValidObjectId(bookid)) {
            return res.status(400).json({ message: "Valid user id and book id are required" });
        }

        const userData = await User.findById(id);

        if (!userData) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        await User.findByIdAndUpdate(id, {
            $pull: { cart: bookid }
        });

        res.status(200).json({
            message: "Book removed from cart successfully"
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/getCart", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;

        if (!id || !mongoose.isValidObjectId(id)) {
            return res.status(400).json({ message: "Valid user id is required" });
        }

        const userData = await User.findById(id).populate("cart");

        if (!userData) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const cart = [...userData.cart].reverse();

        res.status(200).json({ cart });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
});

module.exports = router;
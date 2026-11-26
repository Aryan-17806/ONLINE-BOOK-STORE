const express = require("express");
const router = express.Router();

const User = require("../models/users");
const Order = require("../models/order");
const { authenticateToken } = require("./userAuth");

router.post("/placeOrder", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const { order } = req.body;

        if (!id) {
            return res.status(400).json({ message: "User id is required" });
        }

        if (!Array.isArray(order) || order.length === 0) {
            return res.status(400).json({ message: "Order items are required" });
        }

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        for (const data of order) {
            if (!data.bookId) {
                return res.status(400).json({ message: "Book id is required for every order item" });
            }

            const newOrder = new Order({
                user: id,
                book: data.bookId
            });

            await newOrder.save();

            await User.findByIdAndUpdate(id, {
                $push: { order: newOrder._id },
                $pull: { cart: data.bookId }
            });
        }

        res.status(201).json({
            message: "Order placed successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.get("/getOrders", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;

        if (!id) {
            return res.status(400).json({ message: "User id is required" });
        }

        const user = await User.findById(id).populate({
            path: "order",
            populate: { path: "book" }
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            data: [...user.order].reverse()
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
});

module.exports = router;
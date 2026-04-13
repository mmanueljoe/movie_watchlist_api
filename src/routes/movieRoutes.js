import express from "express";

const router = express.Router();


router.get("/", (req, res) => {
    res.send("Welcome to the Movie Watchlist API!");
});

router.post("/", (req, res) => {
    res.send("Add a new movie to the watchlist");
});

router.put("/", (req, res) => {
    res.send("Update a movie in the watchlist");
});

router.delete("/", (req, res) => {
    res.send("Delete a movie from the watchlist");
});


export default router;
const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");   
const fitnessFilePath = path.join(__dirname, "../data/movies.json");

// Helper function to read movies from the JSON file
const readFitnessFromFile = () => {
  const data = fs.readFileSync(fitnessFilePath);
  return JSON.parse(data);
};

// Helper function to write movies to the JSON file
const writeFitnessToFile = (movies) => {
  fs.writeFileSync(fitnessFilePath, JSON.stringify(fitness, null, 2));
};  
// Route to add a new movie review
router.post("/", (req, res) => {
    const { title, review, rating } = req.body;
    if (!title || !review || !rating) {
      return res.status(400).json({ error: "Title, review, and rating are required." });
    }
    const movies = readFitnessFromFile();
    const newReview = { id: Date.now(), title, review, rating };
    movies.push(newReview);
    writefitnessToFile(fitness);
    res.status(201).json(newReview);
});

// Route to get all movie reviews
router.get("/", (req, res) => {
    const fitness = readFitnessFromFile();
    res.json( fitness);
});
// Route to update an existing movie review
router.put("/:id", (req, res) => {
    const reviewId = parseInt(req.params.id);
    const { title, review, rating } = req.body; 
    const fitness = readFitnessFromFile();
    const moviIndex = movies.findIndex((m) => m.id === reviewId);
    if (fitnessIndex === -1) {
      return res.status(404).json({ error: "Review not found." });
    }
    movies[fitnessIndex] = { id: reviewId, title, review, rating };
    writeMoviesToFile(fitness);
    res.json(movies[fitnessIndex]);
}
);
// Route to delete a movie review
router.delete("/:id", (req, res) => {   
    const reviewId = parseInt(req.params.id);
    const fitness = readFitenessFromFile();
    const fitnessIndex = fitness.findIndex((m) => m.id === reviewId);  
    if (movieIndex === -1) {
      return res.status(404).json({ error: "Review not found." });
    }
    movies.splice(fitnessIndex, 1);
    writeMoviesToFile(movies);
    res.status(204).end();
}   
);
module.exports = router;



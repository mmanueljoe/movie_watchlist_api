import { prisma } from "../config/db";

const addToWatchlist = async (req, res) => {
  const { movieId, status, rating, notes, userId } = req.body;

  // verify that the movie exists in the database
  const movie = await prisma.movie.findUnique({ where: { id: movieId } });
  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  // check if the movie is already in the user's watchlist
  const existingEntry = await prisma.watchlistItem.findFirst({
    where: {
      userId: userId,
      movieId: movieId,
    },
  });

  if (existingEntry) {
    return res.status(400).json({ error: "Movie is already in the watchlist" });
  }

  // create a new watchlist entry
  const watchlistEntry = await prisma.watchlistItem.create({
    data: {
      movieId: movieId,
      status: status || "PLANNED",
      rating: rating,
      notes: notes,
      userId: userId,
    },
  });

  res.status(201).json({
    status: "Movie added to watchlist successfully",
    data: watchlistEntry,
  });
};

export { addToWatchlist };

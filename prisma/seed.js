import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const createrId = "clh9v6m8t0000l3l5c2h8y1j"; // Replace with an actual user ID from your database

const movie = [
  {
    title: "Inception",
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.",
    releaseDate: new Date("2010-07-16"),
    genre: "Sci-Fi",
    rating: 8.8,
    creatorId: createrId,
  },
  {
    title: "The Shawshank Redemption",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    releaseDate: new Date("1994-09-22"),
    genre: "Drama",
    rating: 9.3,
    creatorId: createrId,
  },
  {
    title: "The Godfather",
    description:
      "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    releaseDate: new Date("1972-03-24"),
    genre: "Crime",
    rating: 9.2,
    creatorId: createrId,
  },
];

const main = async () => {
  console.log("Seeding database...");

  for (const movieData of movie) {
    await prisma.movie.create({
      data: movieData,
    });
    console.log(`Created movie: ${movieData.title}`);
  }

  console.log("Database seeding completed.");
};

try{
    await main();
}catch (error) {
    console.error("Error seeding database:", error);
}finally {
    await prisma.$disconnect();
}
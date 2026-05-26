const mongoose = require("mongoose");
const Movie = require("./models/Movie");

const MONGO_URI = process.env.MONGO_URI || process.env.DATABASE_URL || "mongodb://localhost:27017/catchmyflick";

let isUsingMock = false;

// Mock in-memory data for fallback
const mockUsers = [
  { id: "1", name: "Raju Rastogi", email: "raju@gmail.com", password: "password123" }
];
const mockUserCarts = {};
const mockMovies = [
  {
    _id: "movie_1",
    title: "Kabhi Khushi Kabhie Gham",
    genre: "Drama / Family / Romance",
    price: 180.00,
    times: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"],
    seats: { "10:00 AM": 50, "1:30 PM": 32, "5:00 PM": 10, "8:30 PM": 80 },
    rating: "8.2",
    poster: "http://127.0.0.1:5000/images/k3g.jpg",
    description: "A legendary family saga where the bond of love is tested by pride, traditions, and status. Yashvardhan Raichand's disowned adopted son Rahul finds a new life, while his younger brother Rohan embarks on a mission to reunite the family."
  },
  {
    _id: "movie_2",
    title: "Ra.One",
    genre: "Sci-Fi / Action / Superhero",
    price: 160.00,
    times: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"],
    seats: { "11:00 AM": 60, "2:30 PM": 45, "6:00 PM": 12, "9:30 PM": 90 },
    rating: "6.8",
    poster: "http://127.0.0.1:5000/images/raone.jpg",
    description: "A gaming programmer's digital antagonist, Ra.One, escapes into the real world. Only G-One, a superhero modeled after the programmer's own likeness, can protect his family."
  },
  {
    _id: "movie_3",
    title: "Kuch Kuch Hota Hai",
    genre: "Romance / Drama / Comedy",
    price: 150.00,
    times: ["12:00 PM", "3:30 PM", "7:00 PM", "10:30 PM"],
    seats: { "12:00 PM": 40, "3:30 PM": 15, "7:00 PM": 5, "10:30 PM": 65 },
    rating: "7.6",
    poster: "http://127.0.0.1:5000/images/kkhh.jpg",
    description: "An eight-year-old girl reads a letter left by her late mother, embarking on a quest to reunite her widowed father, Rahul, with his college best friend, Anjali."
  },
  {
    _id: "movie_4",
    title: "Dhurandhar",
    genre: "Action / Thriller / Masala",
    price: 140.00,
    times: ["9:30 AM", "1:00 PM", "4:30 PM", "8:00 PM"],
    seats: { "9:30 AM": 70, "1:00 PM": 50, "4:30 PM": 28, "8:00 PM": 85 },
    rating: "7.9",
    poster: "http://127.0.0.1:5000/images/dhurandhar.jpg",
    description: "A fearless local champion rises to protect his town from a powerful syndicate, leading to a high-octane battle of strength, honor, and traditional values."
  },
  {
    _id: "movie_5",
    title: "Chand Mera Dil",
    genre: "Retro / Romantic / Musical",
    price: 130.00,
    times: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"],
    seats: { "10:30 AM": 30, "2:00 PM": 22, "5:30 PM": 8, "9:00 PM": 55 },
    rating: "7.4",
    poster: "http://127.0.0.1:5000/images/cmd.jpg",
    description: "A beautiful romantic tale set against a backdrop of classic Bollywood melodies, proving that true love shines brightest even in the darkest nights."
  },
  {
    _id: "movie_6",
    title: "Om Shanti Om",
    genre: "Fantasy / Comedy / Drama",
    price: 170.00,
    times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"],
    seats: { "11:30 AM": 80, "3:00 PM": 48, "6:30 PM": 15, "10:00 PM": 95 },
    rating: "8.1",
    poster: "http://127.0.0.1:5000/images/oso.jpg",
    description: "In the 1970s, a junior artist falls in love with a superstar actress, but is killed trying to save her. Reincarnated in the modern era, he seeks justice and his lost love."
  },
  {
    _id: "movie_7",
    title: "Rockstar",
    genre: "Musical / Drama / Romance",
    price: 160.00,
    times: ["9:00 AM", "12:30 PM", "4:00 PM", "7:30 PM"],
    seats: { "9:00 AM": 50, "12:30 PM": 42, "4:00 PM": 2, "7:30 PM": 75 },
    rating: "7.7",
    poster: "http://127.0.0.1:5000/images/rockstar.jpg",
    description: "Janardhan Jakhar, a simple college student, chases his dream of becoming a musical icon. His journey leads him to deep artistic heartbreak, transforming him into Jordan, the rockstar."
  }
];

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB Atlas...");
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 4000 // Time out after 4 seconds
    });
    console.log("Connected to MongoDB successfully!");
    isUsingMock = false;
    
    // Seed initial movies if not present
    await seedInitialData();
  } catch (err) {
    console.warn("\n⚠️  MongoDB Connection Failed:", err.message);
    console.warn("⚠️  Falling back to TEMPORARY IN-MEMORY MOCK DATABASE so the website runs perfectly without crashing!\n");
    isUsingMock = true;
  }
};

async function seedInitialData() {
  try {
    const count = await Movie.countDocuments();
    if (count === 0) {
      console.log("No movies found in database. Seeding initial movie data...");
      
      const seededMovies = mockMovies.map(m => ({
        ...m,
        // Make the poster path served dynamically from backend
        poster: `http://127.0.0.1:5000/images${m.poster.substring(m.poster.lastIndexOf("/"))}`
      }));
      
      await Movie.insertMany(seededMovies);
      console.log("Successfully seeded 7 movies with backend-served poster paths.");
    } else {
      console.log(`Database already has ${count} movies. Seeding skipped.`);
    }
  } catch (err) {
    console.error("Error seeding movie data:", err);
  }
}

module.exports = {
  connectDB,
  isMock: () => isUsingMock,
  mockData: {
    users: mockUsers,
    userCarts: mockUserCarts,
    movies: mockMovies
  }
};

// 1️⃣ Import dependencies
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");


// 2️⃣ Create Express app
const app = express();

// 3️⃣ Middleware
app.use(cors());            // Allow cross-origin requests
app.use(express.json());     // Parse JSON request bodies

// 4️⃣ Connect to MongoDB
const mongoURI = "mongodb://127.0.0.1:27017/lostfound"; // Database will be auto-created
mongoose.connect(mongoURI)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.error("MongoDB connection error:", err));

// 5️⃣ Create Mongoose schema & model for users
const UserSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  admNumber: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  phoneNumber: { type: String, required: true },
  age: { type: Number, required: true },
  password: { type: String, required: true } // optional if you want passwords
}, { timestamps: true });

// 5️⃣a Hash password before saving
UserSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next(); // only hash if password is new or changed
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

// 5️⃣b Compare password for login
UserSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", UserSchema);

// 6️⃣ Signup route
app.post("/api/users/signup", async (req, res) => {
  try {
    const { fullName, admNumber, email, gender, phoneNumber, age, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already registered" });

    // Create new user
    const newUser = new User({ fullName, admNumber, email, gender, phoneNumber, age, password  });
    await newUser.save(); // password is hashed automatically

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// 7️⃣ Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
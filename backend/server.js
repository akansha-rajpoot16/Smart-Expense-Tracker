const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Expense = require("./models/Expense");
const User = require("./models/User");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

/* ===============================
   MongoDB Atlas Connection
================================ */
mongoose.connect(
  "mongodb+srv://2k23csds2313375_db_user:ayushi162005@clustertest.gle1mal.mongodb.net/expenseDB?retryWrites=true&w=majority&appName=ClusterTest"
)
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err));

/* ===============================
   Test Route
================================ */
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

/* ===============================
   REGISTER API
================================ */
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

/* ===============================
   LOGIN API
================================ */
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
      { id: user._id },
      "secretkey",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

/* ===============================
   ADD EXPENSE API
================================ */
app.post("/add-expense", async (req, res) => {
  try {
    const { userId, amount, category, date, note } = req.body;

    const newExpense = new Expense({
      user: userId,
      amount,
      category,
      date,
      note
    });

    await newExpense.save();

    res.status(201).json({
      message: "Expense added successfully"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

/* ===============================
   GET USER EXPENSES API
================================ */
app.get("/get-expenses/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const expenses = await Expense.find({ user: userId })
      .sort({ date: -1 });

    res.json(expenses);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

/* ===============================
   DELETE EXPENSE API
================================ */
app.delete("/delete-expense/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await Expense.findByIdAndDelete(id);

    res.json({
      message: "Expense deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

/* ===============================
   Start Server
================================ */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
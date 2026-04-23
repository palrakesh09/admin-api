const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash");

const app = express();

// DB
mongoose.connect("mongodb://127.0.0.1:27017/problog")
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

// middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.use(cookieParser());

// session + flash
app.use(session({
  secret: "secret",
  resave: false,
  saveUninitialized: true
}));

app.use(flash());

// global vars
app.use((req, res, next) => {
  res.locals.success = req.flash("success") || [];
  res.locals.error = req.flash("error") || [];
  res.locals.userId = req.cookies.userId;
  next();
});

// routes
const blogRoutes = require("./routes/blogRoutes");
const adminRoutes = require("./routes/adminRoutes");
const authRoutes = require("./routes/authRoutes");

const blogApiRoutes = require("./routes/api/blogApiRoutes");
const categoryApiRoutes = require("./routes/api/categoryApiRoutes");
const authApiRoutes = require("./routes/api/authApiRoutes");

app.use("/", blogRoutes);
app.use("/admin", adminRoutes);
app.use("/", authRoutes);

// API
app.use("/api/blogs", blogApiRoutes);
app.use("/api/categories", categoryApiRoutes);
app.use("/api/auth", authApiRoutes);

app.listen(3000, () => console.log("Server running"));
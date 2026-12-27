const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const app = express();
const path = require("path");

const session = require("express-session");

const authRouter=require('./routes/auth');
const studentRouter=require('./routes/student');
const adminRouter=require('./routes/admin');

app.use(cors({
    origin: [
        "http://127.0.0.1:5501",
        "http://localhost:5500",
        "https://shwetarai22.github.io",
        "https://legendary-space-couscous-4qwjv65pj5j9hgv4-5501.app.github.dev"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, ".."), {
    dotfiles: "deny",
    index: "index.html"
}));

app.set("trust proxy", 1);
const isProduction = process.env.NODE_ENV === "production";
app.use(session({
    name:"s_ID",
    secret:process.env.SESSION_SECRET_CODE,
    resave:false,
    saveUninitialized:false,
    cookie:{
        httpOnly:true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax"
        // maxAge:60*60*1000 //1hrs
    }
}));

app.use('/api/auth',authRouter);
app.use('/api/student',studentRouter);
app.use('/api/admin',adminRouter);




db.query("SELECT 1")
    .then(() => {
        console.log("MySQL database connected!");
    })
    .catch((err) => {
        console.log("MySQL connection failed:", err.message);
    });
    
app.get("/", (req, res) => {
    res.send("ExamSphere Server is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
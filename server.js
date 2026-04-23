import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import session from "express-session";
import pool from './config/db.js';

const app = express();

app.use(cors());
app.use(cookieParser());

app.use(express.json());

app.use(
  session({
    secret: 'your_session_secret',
    resave:false,
    saveUninitialized: false,
  })
);

// app.use(passport.initialize());
// app.use(passport.session());

//Routes 
app.use('/api/auth', authRoutes);

pool.query("SELECT 1")
  .then(() => console.log("DB connected"))
  .catch(err => console.error("DB connection error", err));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`
  Server is running on ${PORT}`));
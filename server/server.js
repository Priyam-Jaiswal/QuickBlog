import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import connectDB from './configs/db.js';
import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/blogRoutes.js';
import authRoutes from "./routes/authRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";



const app = express();

// ✅ Wrap connectDB in an async IIFE (top-level await sometimes fails in some Node setups)
(async () => {
  await connectDB();
})();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ Routes
app.get('/', (req, res) => res.send('API is Working'));
app.use('/api/admin', adminRouter);
app.use('/api/blog', blogRouter);
app.use("/api/auth", authRoutes);
app.use("/api/comment", commentRoutes);

const PORT = process.env.PORT || 3000;

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});

export default app;

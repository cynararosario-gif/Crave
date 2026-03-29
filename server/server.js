import express from 'express';
import cors from 'cors';
import recipesRouter from './routes/recipeRoutes.js';
import imageRouter from './routes/imageRoutes.js';
import cartRouter from './routes/cartRoutes.js';
import aiRouter from './routes/aiRoutes.js';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'CraveCart API is running' });
});

app.use('/api/recipes', recipesRouter);
app.use('/api/ai', aiRouter);
app.use('/api', imageRouter);
app.use('/api/cart', cartRouter);

app.listen(PORT, () => {
  console.log(`CraveCart server running on port ${PORT}`);
});

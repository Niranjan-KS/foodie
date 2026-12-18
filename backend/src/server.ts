import 'dotenv/config';
import { app } from './app.js';
import { connectDB } from './config/db.js';
const port = Number(process.env.PORT || 5000);
connectDB()
  .then(() => app.listen(port, () => console.log(`Foodie API: http://localhost:${port}/api`)))
  .catch(err => {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  });

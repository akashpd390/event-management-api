
import { connectDB } from './lib/db';
import app from './app';
import { connectCloudinary } from './lib/cloudinary';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  connectDB();
  connectCloudinary();
});

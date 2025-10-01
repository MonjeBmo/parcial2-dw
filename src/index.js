import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./db.js";

const PORT = process.env.PORT || 4000;
const URI = process.env.MONGODB_URI;

(async () => {
  await connectDB(URI);
  app.listen(PORT, () => {
    console.log(`Server escuchando en http://localhost:${PORT}`);
  });
})();

import express from "express";
import cors from "cors";
import path from "path";
import { createServer } from "vite";
import { registerRoutes } from "./routes";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

async function startServer() {
  try {
    // Create Vite server in middleware mode
    const vite = await createServer({
      server: { middlewareMode: true },
      root: path.resolve(__dirname, '../client'),
      appType: 'spa',
    });

    // Use vite's middleware
    app.use(vite.ssrFixStacktrace);
    app.use(vite.middlewares);

    // Register API routes
    const server = await registerRoutes(app);

    // Serve static files in production
    if (process.env.NODE_ENV === 'production') {
      app.use(express.static(path.resolve(__dirname, '../client/dist')));
      app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, '../client/dist/index.html'));
      });
    }
    
    server.listen(Number(PORT), "0.0.0.0", () => {
      console.log(`Corrydor server running on port ${PORT}`);
      console.log(`Frontend: http://localhost:${PORT}`);
      console.log(`API: http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
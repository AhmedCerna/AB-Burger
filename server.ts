import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/order", (req, res) => {
    const { name, phone, item, quantity, type } = req.body;
    console.log(`New Order Received:`, { name, phone, item, quantity, type });
    
    // Simulate order processing
    setTimeout(() => {
      res.json({ 
        success: true, 
        message: "Order placed successfully! We'll contact you shortly.",
        orderId: Math.random().toString(36).substr(2, 9).toUpperCase()
      });
    }, 1000);
  });

  app.post("/api/newsletter", (req, res) => {
    const { email } = req.body;
    console.log(`Newsletter signup: ${email}`);
    res.json({ success: true, message: "Subscribed successfully!" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

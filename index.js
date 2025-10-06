import express from "express";
import axios from "axios";
import cheerio from "cheerio";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/fetch", async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: "Missing URL" });
    const html = (await axios.get(url)).data;
    const $ = cheerio.load(html);
    const origin = new URL(url).origin;
    const links = [...new Set($("a[href]").map((i, el) => new URL($(el).attr("href"), url).href)
      .get().filter(l => l.startsWith(origin)))];
    res.json({ links });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3000, () => console.log("Server running"));
export default app;

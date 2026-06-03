import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const notices = await prisma.notice.findMany({
        orderBy: [
          { priority: "desc" },
          { publishDate: "desc" }
        ],
      });

      res.status(200).json(notices);
      return;
    }

    if (req.method === "POST") {
      const { title, body, category, priority, publishDate } = req.body;

      if (!title || !body || !category || !priority || !publishDate) {
        res.status(400).json({ error: "Missing fields" });
        return;
      }

      const notice = await prisma.notice.create({
        data: {
          title,
          body,
          category,
          priority,
          publishDate: new Date(publishDate),
        },
      });

      res.status(201).json(notice);
      return;
    }

    res.status(405).json({ error: "Method not allowed" });
    return;

  } catch (err) {
    console.error("API ERROR:", err);
    res.status(500).json({ error: err.message });
    return;
  }
}
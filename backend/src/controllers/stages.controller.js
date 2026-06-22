import { prisma } from "../lib/prisma.js";

// GET /api/stages  -> the stage template (ordered)
export async function listStages(req, res) {
  const stages = await prisma.stage.findMany({ orderBy: { orderIndex: "asc" } });
  res.json({ stages });
}

import { validRows } from "../../lib/technologies";
import { createHash, timingSafeEqual } from "node:crypto";
import { collection, readProjects } from "../../lib/database";

const digest = (value) => createHash("sha256").update(value).digest();
const validText = (value) =>
  typeof value === "string" && value.trim() && value.length <= 1000;
const link = (value) =>
  validText(value) && /^https?:\/\//i.test(value) && URL.canParse(value);

function projectError(p, titles) {
  for (const [key, name] of Object.entries({
    title: "Project title", label: "Category badge", description: "Description",
    alt: "Image description",
  })) {
    if (!validText(p?.[key])) return [key, name + " must contain 1?1000 characters."];
  }
  const title = p.title.trim();
  if (titles.has(title)) return ["title", "Title duplicates project " + titles.get(title) + ". Choose a different title."];
  if (!["pink", "blue", "violet", "teal"].includes(p.accent))
    return ["accent", "Choose an accent color."];
  if (!validText(p.image) || !(link(p.image) || /^\/images\/(?:[\w-]+\/)*[\w.-]+$/.test(p.image)))
    return ["image", "Use an image URL starting with https:// or a path like /images/example.webp."];
  if (!link(p.source)) return ["source", "Enter a source URL starting with https:// or http://."];
  if (p.live && !link(p.live)) return ["live", "Enter a full demo URL or clear it."];
  if (p.liveLabel && !validText(p.liveLabel)) return ["liveLabel", "Invalid demo label."];
  if (p.category && !validText(p.category)) return ["category", "Invalid category."];
  if (!Array.isArray(p.tools) || p.tools.length > 20 || !p.tools.every(validText))
    return ["tools", "Use up to 20 comma-separated technologies."];
}

export const config = { api: { bodyParser: { sizeLimit: "256kb" } } };

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  const error = (status, message) =>
    res.status(status).json({ error: message });
  if (req.method !== "POST") return error(405, "Use POST.");
  const password = process.env.ADMIN_PASSWORD;
  if (
    !password ||
    !timingSafeEqual(
      digest(req.headers.authorization || ""),
      digest("Bearer " + password),
    )
  ) {
    return error(401, "Incorrect admin password.");
  }
  const { action, projects, revision, technologies } = req.body || {};
  try {
    if (action === "load") return res.json(await readProjects());
    const techOnly = action === "publishTechnologies";
    if (!techOnly && action !== "publish") return error(400, "Unknown action.");
    if (!Number.isSafeInteger(revision) || revision < 0)
      return error(400, "Missing portfolio revision. Sign in again.");
    if (!techOnly) {
      if (!Array.isArray(projects) || projects.length > 50)
        return error(400, "Provide a list of up to 50 projects.");
      const titles = new Map();
      for (const [index, project] of projects.entries()) {
        const issue = projectError(project, titles);
        if (issue) {
          const [field, message] = issue;
          return res.status(400).json({
            projectIndex: index, field,
            error: "Project " + (index + 1) + " ? " + message,
          });
        }
        titles.set(project.title.trim(), index + 1);
      }
    }
    if (!validRows(technologies)) {
      return error(400, "Each technology needs a name and a built-in icon, HTTPS URL or local image path. Limit each row to 30 items.");
    }
    const saved = await collection().findOneAndUpdate(
      { _id: "featured", revision },
      { $set: techOnly ? { technologies } : { projects, technologies }, $inc: { revision: 1 } },
      { upsert: revision === 0, returnDocument: "after", includeResultMetadata: false },
    );
    if (!saved || saved.revision !== revision + 1)
      return error(409, "Portfolio changed. Reload before publishing.");
    return res.json(saved);
  } catch (err) {
    if (err.code === 11000)
      return error(409, "Portfolio changed. Reload before publishing.");
    return error(
      503,
      "Cannot access MongoDB. Check Atlas connectivity and permissions.",
    );
  }
}

import { getCollection } from "astro:content";

export { name, description } from "./brand.mjs";

export async function getIssues() {
  const issues = await getCollection("newsletter");
  return issues.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

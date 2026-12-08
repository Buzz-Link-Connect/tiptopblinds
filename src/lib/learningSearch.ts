import { clientProjects, learningTopics } from "@/data/learningCentre";

export interface LearningSearchResult {
  id: string;
  title: string;
  category: string;
  kind: "guide" | "project";
  readTime?: number;
}

const normalise = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export function searchLearningCentre(query: string): LearningSearchResult[] {
  const words = normalise(query).split(" ").filter(Boolean);
  if (!words.length) return [];
  const matches = (text: string) => words.every((word) => normalise(text).includes(word));
  const seen = new Set<string>();
  const results: LearningSearchResult[] = [];
  for (const topic of learningTopics) {
    for (const article of topic.articles) {
      if (seen.has(article.slug) || !matches(`${article.title} ${article.slug} ${topic.label}`)) continue;
      seen.add(article.slug);
      results.push({ id: article.slug, title: article.title, category: topic.label, kind: "guide", readTime: article.readTime });
    }
  }
  for (const project of clientProjects) {
    if (matches(`${project.name} ${project.location} ${project.type} ${project.products.join(" ")} ${project.story}`)) {
      results.push({ id: project.id, title: project.name, category: project.location, kind: "project" });
    }
  }
  return results;
}
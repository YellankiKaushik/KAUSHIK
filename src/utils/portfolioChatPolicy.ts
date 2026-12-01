const enhancedCategories = new Set([
  "identity",
  "projects",
  "project_detail",
  "skills",
  "experience",
  "challenges",
  "achievements",
  "writing",
]);

export const isAIEnhancedCategory = (category: string) => enhancedCategories.has(category);

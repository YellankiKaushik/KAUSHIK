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

/** @param {string} category */
export const isAIEnhancedCategory = category => enhancedCategories.has(category);

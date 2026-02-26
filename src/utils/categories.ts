export interface Category {
  name: string;
  query: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  { name: "Frontend", query: "keywords:react,vue,svelte", description: "UI frameworks & libraries" },
  { name: "CLI Tools", query: "keywords:cli,command-line", description: "Command-line tools" },
  { name: "Testing", query: "keywords:test,testing", description: "Test frameworks & utilities" },
  { name: "Bundlers", query: "keywords:bundler,build-tool", description: "Build & bundle tools" },
  { name: "Database", query: "keywords:database,sql,orm", description: "Database clients & ORMs" },
  { name: "API/HTTP", query: "keywords:http,api,rest", description: "HTTP clients & API tools" },
  { name: "Utilities", query: "keywords:utility,helper", description: "General-purpose utilities" },
  { name: "CSS/Styling", query: "keywords:css,tailwind,sass", description: "Styling solutions" },
];

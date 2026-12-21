// Markdown files are imported as text (the "Text" rule in wrangler.jsonc).
declare module "*.md" {
  const text: string;
  export default text;
}

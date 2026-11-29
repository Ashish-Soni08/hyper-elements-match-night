// Inter (SIL OFL, see fonts/OFL.txt) for the PDF and the image, which draw only
// the fonts they're given. The email and page use the theme's font stack.
const face = (weight: number, style: "normal" | "italic") => ({
  family: "Inter",
  src: `./fonts/inter-latin-${weight}-${style}.woff`,
  format: "woff" as const,
  weight,
  style,
});

export const interFonts = [face(400, "normal"), face(400, "italic"), face(700, "normal"), face(800, "normal")];

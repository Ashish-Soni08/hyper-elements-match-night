import { defineTheme } from "@hyper-elements/react";

// Night-court palette: navy glass, court blue, ball yellow.
export const matchNight = defineTheme({
  colors: {
    background: "#E9EEF4",
    foreground: "#0E1B2C",
    primary: "#1F6FEB",
    // Darker blue: the button's hover, and small blue text on the grey ground (5.6:1 there; #1F6FEB is 4.0:1).
    primaryStrong: "#1858C4",
    primaryForeground: "#FFFFFF",
    muted: "#5B6B7F",
    border: "rgba(14, 27, 44, 0.08)",
    ink: "#0E1B2C",
    ball: "#D7F23A",
    card: "#FFFFFF",
  },
  fonts: {
    body: "Inter, 'Segoe UI', Arial, sans-serif",
    heading: "Inter, 'Segoe UI', Arial, sans-serif",
  },
  fontSizes: { body: 15 },
  lineHeights: { body: 1.55 },
  elements: {
    Heading: {
      fontWeight: 800,
      by: {
        level: {
          1: { fontSize: 34, lineHeight: 1.15, mobile: { fontSize: 28 } },
          2: { fontSize: 22, lineHeight: 1.25 },
        },
      },
    },
    Button: { borderRadius: 10, fontWeight: 700, padding: [14, 28], hover: { backgroundColor: "{colors.primaryStrong}" } },
  },
  // Classic Outlook ignores alpha, so the email gets the same hairline pre-blended onto white.
  formats: { email: { colors: { border: "#ECEDEE" } } },
  styles: {
    band: { padding: [36, 40, 28, 40], gap: 12, mobile: { padding: [28, 20] } },
    card: { backgroundColor: "{colors.card}", padding: [32, 40], gap: 16, mobile: { padding: [24, 20] } },
    eyebrow: { fontSize: 12, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase" },
  },
});

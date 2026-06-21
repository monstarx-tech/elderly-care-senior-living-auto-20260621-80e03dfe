// Design system tokens exactly aligned with the approved plan.
// Nested keys only. No duplicate structures.

export const designSystem = {
  colors: {
    bg: "#F8F5F1",       // Warm white / harbor sand
    text: "#25323A",     // Deep ink blue / charcoal
    accent: "#1C4B5A",   // Deep harbor teal / slate
    secondary: "#A6C3B8" // Sea-glass green
  },
  typography: {
    fonts: {
      display: "'Cormorant Garamond', serif",
      body: "'Work Sans', sans-serif"
    },
    sizes: {
      subtitle: "text-sm uppercase tracking-widest text-[#1C4B5A] font-medium font-body",
      h1: "font-display text-4xl md:text-5xl lg:text-6xl text-[#25323A] font-normal leading-tight",
      h2: "font-display text-3xl md:text-4xl text-[#25323A] font-normal leading-snug",
      h3: "font-display text-2xl md:text-3xl text-[#25323A] font-medium leading-normal",
      body: "font-body text-base text-[#25323A]/90 leading-relaxed md:leading-loose",
      caption: "font-body text-sm text-[#25323A]/70"
    }
  },
  spacing: {
    sectionPadding: "py-16 md:py-24",
    innerPadding: "px-6 md:px-12 lg:px-16"
  },
  containers: {
    maxWidth: "max-w-6xl mx-auto px-6 md:px-8"
  }
};

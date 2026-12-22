import ProjectBrief from "./ProjectBrief";

/* ==========================================================================
   Mama's NY Style Pizza. All the words and images for this page live here;
   the layout comes from ProjectBrief.jsx (shared with the other brand pages).

   Lines marked "Draft" are placeholders. Edit them to match the real brief.
   ========================================================================== */
const brief = {
  title: "Mama's NY Style Pizza",
  cover: { src: "/images/mamas-ny-style-pizza-thumbnail.jpg", alt: "Mama's NY Style Pizza logo" },
  summary:
    "Create a brand identity for Mama's NY Style Pizza, including a logo and mural artwork for the restaurant's interior.",

  facts: {
    role: "Graphic Designer & Muralist", // TO ADD: your role in the project
    audience: "Local foodies, Muslim families, Young adults",
    deliverables: "Logo & Mural", // TO ADD: project deliverables
  },

  objective: {
    label: "01 / Objective",
    paragraphs: [
      "Mama's NY Style Pizza's owner opened this joint to combine her two identities: being a New Yorker and a South-Asian Muslim. She wanted to create a brand identity that reflected her love for New York, a home away from home. Everything from the food, logo, and interior design needed to reflect her vision of a New York-style pizza joint.",
    ],
  },

  // Direction: process work. Replace the file names with yours, and add or
  // remove lines if you have more or fewer images.
  sections: [
    {
      label: "02 / Direction",
      subheading: "Logo Iterations",
      split: true, // heading on the left, write-up on the right
      // Stitch draft
      intro:
        "I went for a delicate, hand-drawn feel for the logo. I wanted to capture the essence of a family-owned pizza joint, while maintaining a clean, modern aesthetic. I sketched out three iterations of the logo, refining the mark and typography with each iteration.",
      layout: "grid",
      columns: 3,
      aspect: "1 / 1",
      fit: "contain", // even square tiles, each logo shown whole
      images: [
        // captions: Stitch draft
        { src: "/images/mamas-pizza-folder/logo-iteration-1.jpg", alt: "Mama's NY Style Pizza logo, first iteration", caption: "Iteration 1" },
        { src: "/images/mamas-pizza-folder/logo-iteration-2.jpg", alt: "Mama's NY Style Pizza logo, second iteration", caption: "Iteration 2" },
        { src: "/images/mamas-pizza-folder/logo-iteration-3.jpg", alt: "Mama's NY Style Pizza logo, third iteration", caption: "Iteration 3" },
      ],
    },
    {
      continues: true,
      subheading: "Mural Sketch",
      split: true,
      // Stitch draft
      intro:
        "For the dining-room mural, I pulled inspiration from Mellow Mushroom's 'hippie'-style murals. Instead of a fully psychedelic approach, I went for a more family-friendly feel. I sketched out the first panel, and then refined each panel as I went along. Each panel represents a different pizza topping.",
      layout: "row", // the two inspiration pictures side by side, same height
      images: [
        {
          src: "/images/mamas-pizza-folder/mellow-mushroom-inspo-2.jpg",
          alt: "Mellow Mushroom restaurant exterior covered in a colorful mural",
          caption: "Inspiration · Mellow Mushroom",
          ratio: 1200 / 818,
        },
        {
          src: "/images/mamas-pizza-folder/mellow-mushroom-inspo-3.jpeg",
          alt: "Mellow Mushroom mural detail",
          caption: "Inspiration · Mellow Mushroom",
          ratio: 1,
        },
      ],
    },
    {
      // the sketch, right under the inspiration pictures
      continues: true,
      layout: "grid",
      columns: 1, // the sketch across the full width, at its real shape
      images: [
        {
          src: "/images/mamas-pizza-folder/mamas-pizza-process-picture.jpg",
          alt: "Mama's NY Style Pizza mural sketch",
          caption: "Mural Sketch", // Stitch draft
        },
      ],
    },
    {
      label: "03 / Deliverables",
      subheading: "Logo",
      layout: "row", // the sign mockup and the square logo side by side, same height
      images: [
        { src: "/images/mamas-pizza-folder/logo-white-on-black-square.jpg", alt: "Mama's NY Style Pizza logo, white on black", ratio: 1 },
        { src: "/images/mamas-pizza.jpg", alt: "Mama's NY Style Pizza logo on a storefront sign", ratio: 5000 / 3337 },
      ],
    },
    {
      continues: true,
      subheading: "Mural",
      layout: "feature",
      wide: true,
      images: [{ src: "/images/mural-full.jpg", alt: "Mama's NY Style Pizza mural" }],
    },
    {
      // the four ingredient panels, right under the full mural
      continues: true,
      layout: "grid",
      images: [
        { src: "/images/mural-onion.jpeg", alt: "Onion mural panel"},
        { src: "/images/mural-pepper.jpeg", alt: "Bell pepper mural panel"},
        { src: "/images/mural-tomato.jpeg", alt: "Tomato mural panel"},
        { src: "/images/mural-mushroom.jpeg", alt: "Mushroom mural panel"},
      ],
    },
  ],
};

export default function Mamas({ openNav }) {
  return <ProjectBrief brief={brief} openNav={openNav} />;
}
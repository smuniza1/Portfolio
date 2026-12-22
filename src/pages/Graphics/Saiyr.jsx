import ProjectBrief from "./ProjectBrief";

/* ==========================================================================
   Saiyr Paper Co. All the words and images for this page live here;
   the layout comes from ProjectBrief.jsx (shared with the other brand pages).

   The facts below come from your live landing page. To add more, fill in
   the "TO ADD" parts: a page section only shows once it's filled in, so
   nothing half-finished appears on your site.
   ========================================================================== */
const SITE = "https://smuniza1.github.io/Saiyr-Product-Landing-Page/";

const brief = {
  title: "Saiyr Paper Co.",
  cover: { src: "/images/saiyr-thumbnail.png", alt: "Saiyr Paper Co." },
  client: {
    name: "Saiyr Paper Co.",
    detail: "Eid & Ramadan greeting cards",
  },

  summary:
    "Design a website and illustrate Ramadan greeting cards catered to Muslims.",

  facts: {
    role: "Founder, Illustrator, & Web Designer", // TO ADD: your role in the project
    audience: "Muslim adults", // TO ADD: who the project is for
    deliverables: "Website & Greeting Cards", // TO ADD: project deliverables
  },

  // Draft: written from the cards and the landing page. Rewrite in your own words.
  objective: {
    label: "01 / Objective",
    paragraphs: [
      "The goal was a set of illustrated cards that capture the small, shared moments of the Ramadan, and a landing page where people can browse the collections and buy them.",
      "The brand is still in the works, and there will be more collections coming out soon."
    ],
  },

  // Draft
  direction: {
    label: "02 / Direction",
    
    // Credit for the artist whose work inspired the cards. Rewrite in your own words.
    inspiration: {
      title: "Inspiration",
      paragraphs: [
      "'Heritage' design has become very popular recently, so I wanted to incorporate some common traditions I've experienced into these cards, like a classic iftar spread and coffee after taraweeh with friends.",
      "I've been following Aryn Lei's work for quite some time. Her collection 'At the Table' inspired the style of my greetings cards. I wanted to illustrate a sense of home, like she does in her work.",
    ],
      href: "https://www.arynlei.com/the-card-gallery",
      label: "Aryn Lei · The Card Gallery",
    },
  },

  sections: [
    {
      label: "03 / Deliverables",
      subheading: "Greeting Cards",
      layout: "row",
      images: [
        { src: "/images/iftar-ramadan-card.png", alt: "Ramadan Mubarak card with an iftar spread", caption: "Ramadan Mubarak card", ratio: 612 / 792 },
        { src: "/images/iftar-card-mockup.png", alt: "Ramadan Mubarak card styled on a table", ratio: 1 },
      ],
    },
    {
      continues: true,
      layout: "row",
      images: [
        { src: "/images/taraweeh-card.png", alt: "Post-taraweeh coffee card with three lattes", caption: "Post-Taraweeh Coffee card", ratio: 1545 / 1999 },
        // Instagram reel of the card, played right on the page
        { embed: "https://www.instagram.com/reel/DUt83lxkQk0/embed/", alt: "Instagram reel of the Post-Taraweeh Coffee card", ratio: 1545 / 1999 },
      ],
    },
    {
      continues: true,
      subheading: "Landing Page",
      layout: "feature",
      wide: true,
      images: [{ src: "/images/saiyr thumbnail.png", alt: "Saiyr Paper Co. landing page" }],
      link: { href: SITE, label: "Visit live site" },
      // shows the live site in a browser window, like the Web Design page
      // (remove live: true to go back to the screenshot)
      browser: { address: "smuniza1.github.io / Saiyr-Product-Landing-Page", live: true },
    },
  ],
};

export default function Saiyr({ openNav }) {
  return <ProjectBrief brief={brief} openNav={openNav} />;
}
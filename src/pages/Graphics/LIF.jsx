import ProjectBrief from "./ProjectBrief";

/* ==========================================================================
   Lost in Frenchlation. All the words and images for this page live here;
   the layout comes from ProjectBrief.jsx (shared with the other brand pages).

   CHECK THESE: lines marked "Stitch draft" were written by Google Stitch,
   not by you. Replace them with what's true about the project.
   ========================================================================== */
const brief = {
  title: "Lost in Frenchlation",
  cover: { src: "/images/LIF-thumbnail.jpg", alt: "Lost in Frenchlation logo" },
  // Stitch draft
  summary:
    "Build a recognizable brand for French cinema screenings with English subtitles, from social media posts to printed event tickets.",

  facts: {
    role: "Graphic Designer", // TO ADD: your role in the project
    audience: "Expats & Tourists", // TO ADD: who the project is for
    discipline: "Social Media & Print",
    deliverables: "Social Media Posts & Tickets", // TO ADD: project deliverables
  },

  objective: {
    label: "01 / Objective",
    // Stitch draft (both paragraphs)
    paragraphs: [
      "Lost in Frenchlation hosts weekly screenings of French films with English subtitles at historic Parisian cinemas, paired with cocktail hours and director Q&As. Every event needed social graphics that communicate screening details in seconds while feeling unmistakably tied to Paris cinema culture, plus printed tickets for admission, popcorn and drinks to use at the screenings themselves.",
      "The brief called for a playful, warm visual system across square Instagram posts, vertical story reminders and printed tickets, to invite a diverse audience of expats and tourists to attend the screenings.",
    ],
  },

  direction: {
    label: "02 / Direction",
    points: [
      {
        title: "Film Imagery",
        text: "Images of French film scenes with a cyan and red glitch effect, taken from the brand identity and the logo.",
      },
      {
        title: "Typography",
        text: "Bold sans serif with compact event details highlighting a clear hierarchy.",
      },
      {
        title: "Tone",
        text: "French-English wordplay that makes every post playful paired with a bold color palette creating an inviting, fun brand,",
      },
    ],
  },

  sections: [
    {
      label: "03 / Deliverables",
      subheading: "Social Media Posts",
      layout: "grid", // each image at its real shape, nothing cropped
      images: [
        { src: "/images/lif-social-1.jpeg", alt: "Lost in Frenchlation feed post 1", href: "https://www.instagram.com/p/Ct0rW8btwnI/" },
        { src: "/images/lif-social-2.jpeg", alt: "Lost in Frenchlation feed post 2", href: "https://www.instagram.com/p/CvZNWEug3OH/" },
        { src: "/images/lif-social-3.jpeg", alt: "Lost in Frenchlation feed post 3", href: "https://www.instagram.com/p/Cv1oVRfgAR1/"},
        { src: "/images/lif-social-4.jpeg", alt: "Lost in Frenchlation feed post 4", href: "https://www.instagram.com/p/CwRsOlqt51K/"},
      ],
    },
    {
      // event tickets: printed admission, popcorn and drink tickets (still under Deliverables)
      continues: true,
      subheading: "Tickets",
      layout: "grid",
      columns: 3,
      images: [
        { src: "/images/lif-ticket-mockup.jpg", alt: "Lost in Frenchlation admission ticket"},
        { src: "/images/lif-popcorn-ticket-mockup.jpg", alt: "Lost in Frenchlation popcorn ticket"},
        { src: "/images/lif-drink-ticket-mockup.jpg", alt: "Lost in Frenchlation drink ticket"},
      ],
    },
  ],
};

export default function LIF({ openNav }) {
  return <ProjectBrief brief={brief} openNav={openNav} />;
}
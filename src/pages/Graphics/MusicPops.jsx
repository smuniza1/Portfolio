import ProjectBrief from "./ProjectBrief";

/* ==========================================================================
   Music Pops. All the words and images for this page live here;
   the layout comes from ProjectBrief.jsx (shared with the other brand pages).

   The summary and flavor names come from your own homepage text. To add
   more, fill in the "TO ADD" parts below: a page section only shows once
   it's filled in, so nothing half-finished appears on your site.
   ========================================================================== */
const brief = {
  title: "Music Pops",
  tag: "Creative Brief · Packaging",
  cover: { src: "/images/music-pops-thumbnail.png", alt: "Music Pops logo" },
  summary:
    "Design packaging for a popping candy that lets you feel music of your favorite songs.",

  facts: {
    role: "Package Designer", // TO ADD: your role in the project
    audience: "People with hearing loss", // TO ADD: who the project is for
    deliverables: "Box Design, Wrapper Designs",
  },

  // Draft: written from what's on the box and wrappers. Rewrite in your own words.
  objective: {
    label: "01 / Objective",
    paragraphs: [
      "Music Pops is a fictional popping candy that lets you feel music the way you do at a loud party: each pouch is synced to the rhythm of a favorite song, so you can taste the beat. The packaging needed to sell that idea at a glance, on a retail box and on every flavor's pouch.",
      <>
        The idea came from the question: <em>how can we make art more accessible to people with disabilities?</em>{" "}
        Music Pops is a conceptual product that lets people with hearing loss experience music in a new way.
      </>,
    ],
  },

  sections: [
    {
      // Direction: laid out like the Mama's page
      label: "02 / Direction",
      subheading: "Iterations",
      split: true, // subheading on the left, description on the right
      // TO ADD: your description, between the quotes
      intro: "",
      layout: "grid",
      columns: 2,
      aspect: "1 / 1",
      fit: "contain", // even square tiles, each design shown whole
      // TO ADD: put your two images in public/images, then fill in their
      // file names and remove the // in front of the two lines below
      images: [
        { src: "/images/music-pops/music-pops-iteration-1.jpg", alt: "Music Pops design, first iteration", caption: "Original concept", fit: "cover" }, // zoomed in to fill its square
        { src: "/images/music-pops-nicki-front.png", alt: "Music Pops design, second iteration", caption: "Redesign" },
      ],
      intro: "Originally I had thought of a trail mix idea, but realized I wanted to cater to adults and children alike. The design needed to be fun and engaging. Something that would stop someone in their tracks and go, 'What's this?' That includes fun colors, flavors, and music that caters to all ages.",
    },
    {
      label: "03 / Deliverables",
      subheading: "Box Design",
      layout: "row", // box design and back panel side by side, same height
      images: [
        { src: "/images/music-pops-box-design.png", alt: "Music Pops box design", ratio: 2551 / 3301 },
        { src: "/images/music-pops/back-panel.jpg", alt: "Music Pops box back panel", caption: "Back Panel detail", ratio: 1104 / 1377 },
      ],
  
    },
    {
      continues: true,
      subheading: "Wrappers",
      intro: "Click thumbnails for front and back designs",
      layout: "grid", // each wrapper's back shows only in the full-size viewer, right after its front
      images: [
        { src: "/images/music-pops-katy-front.png", alt: "Music Pops Bomb Pop wrapper",
          lightboxOnly: [{ src: "/images/music-pops-katy-back.png", alt: "Music Pops Bomb Pop wrapper, back" }] },
        { src: "/images/music-pops-brent-front.png", alt: "Music Pops Orange wrapper",
          lightboxOnly: [{ src: "/images/Musical Mix-04.png", alt: "Music Pops Orange wrapper, back" }] },
        { src: "/images/music-pops-sza-front.png", alt: "Music Pops Tutti Fruity wrapper", 
          lightboxOnly: [{ src: "/images/Musical Mix-06.png", alt: "Music Pops Tutti Fruity wrapper, back" }] },
        { src: "/images/music-pops-nicki-front.png", alt: "Music Pops Blue Raspberry wrapper", 
          lightboxOnly: [{ src: "/images/Musical Mix-08.png", alt: "Music Pops Blue Raspberry wrapper, back" }] },
      ],
    },
  ],
};

export default function MusicPops({ openNav }) {
  return <ProjectBrief brief={brief} openNav={openNav} />;
}
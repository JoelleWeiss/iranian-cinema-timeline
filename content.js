/* =====================================================================
   CONTENT FILE — this is the only file you need to edit for your writing.
   ---------------------------------------------------------------------
   Each year on the timeline is one { ... } block below, in order.

   type: "film"  = full entry (big dot, paragraphs + media)
   type: "note"  = short historical marker (small dot)

   title:     heading shown at the top of the panel
   subtitle:  small line under the heading (e.g. film title · director)

   blocks: the body of the entry, top to bottom. Kinds of block:
     { p: "Your paragraph text." }
         Use <i>Film Title</i> for italics, <b>...</b> for bold.
     { image: "images/file.jpg", caption: "...", credit: "..." }
         Put image files in the images/ folder (or use a full https:// link).
     { youtube: "VIDEO_ID", caption: "..." }
         The ID is the part after watch?v= in a YouTube link.
     { vimeo: "VIDEO_ID", caption: "..." }
     { link: "https://...", label: "...", source: "..." }
         Shows as a clickable card.

   A paragraph followed directly by an image or video sits beside it on
   wide screens (they alternate sides). Leave a field as "" and a dashed
   placeholder box is shown so you can see where it goes.
   ===================================================================== */

const ENTRIES = [
  { year: 1977, type: "film", title: "", subtitle: "", blocks: [
      { p: "" }, { image: "", caption: "", credit: "" },
      { p: "" }, { youtube: "", caption: "" },
      { p: "" }, { link: "", label: "", source: "" },
  ]},
  { year: 1978, type: "note", title: "", blocks: [
      { p: "" }, { image: "", caption: "", credit: "" },
  ]},
  { year: 1979, type: "film", title: "", subtitle: "", blocks: [
      { p: "" }, { image: "", caption: "", credit: "" },
      { p: "" }, { youtube: "", caption: "" },
      { p: "" }, { link: "", label: "", source: "" },
  ]},
  { year: 1980, type: "note", title: "", blocks: [
      { p: "" },
  ]},
  { year: 1983, type: "film", title: "", subtitle: "", blocks: [
      { p: "" }, { image: "", caption: "", credit: "" },
      { p: "" }, { youtube: "", caption: "" },
      { p: "" }, { link: "", label: "", source: "" },
  ]},
  { year: 1997, type: "film", title: "", subtitle: "", blocks: [
      { p: "" }, { image: "", caption: "", credit: "" },
      { p: "" }, { youtube: "", caption: "" },
      { p: "" }, { link: "", label: "", source: "" },
  ]},
  { year: 2005, type: "film", title: "", subtitle: "", blocks: [
      { p: "" }, { image: "", caption: "", credit: "" },
      { p: "" }, { youtube: "", caption: "" },
      { p: "" }, { link: "", label: "", source: "" },
  ]},
  { year: 2009, type: "film", title: "", subtitle: "", blocks: [
      { p: "" }, { image: "", caption: "", credit: "" },
      { p: "" }, { youtube: "", caption: "" },
      { p: "" }, { link: "", label: "", source: "" },
  ]},
  { year: 2010, type: "note", title: "", blocks: [
      { p: "" },
  ]},
  { year: 2011, type: "film", title: "", subtitle: "", blocks: [
      { p: "" }, { image: "", caption: "", credit: "" },
      { p: "" }, { youtube: "", caption: "" },
      { p: "" }, { link: "", label: "", source: "" },
  ]},
  { year: 2017, type: "note", title: "", blocks: [
      { p: "" },
  ]},
  { year: 2019, type: "note", title: "", blocks: [
      { p: "" }, { image: "", caption: "", credit: "" },
  ]},
  { year: 2022, type: "film", title: "", subtitle: "", blocks: [
      { p: "" }, { image: "", caption: "", credit: "" },
      { p: "" }, { youtube: "", caption: "" },
      { p: "" }, { link: "", label: "", source: "" },
  ]},
  { year: 2024, type: "film", title: "", subtitle: "", blocks: [
      { p: "" }, { image: "", caption: "", credit: "" },
      { p: "" }, { youtube: "", caption: "" },
      { p: "" }, { link: "", label: "", source: "" },
  ]},
];

/* =====================================================================
   WORKS CITED — one entry per line, in MLA format.
   Use <i>...</i> for italic titles. Order doesn't matter: entries are
   sorted alphabetically on the page automatically (MLA order).
   ===================================================================== */
const CITATIONS = [
  "",
];

/* DISCLAIMERS — one paragraph per line (fair use, image credits, etc.) */
const DISCLAIMERS = [
  "",
];

/* ABOUT — your information, shown at the very bottom. Leave "" to hide a line. */
const ABOUT = {
  name: "",
  course: "",
  instructor: "",
  school: "",
  date: "",
  email: "",
  note: "",      // optional short line (e.g. acknowledgments)
};

/* Everything the mini-me says lives here. Edit freely. */
export const places = [
  { to: "/", name: "Home", x: 250, say: "Hey, I'm Arslan. Walk me around with the arrow keys, or click any building.", touch: "Hey, I'm Arslan. Use the arrows, or drag your finger and I'll follow." },
  { to: "/about", name: "About", x: 590, say: "This is home base. Come in and I'll tell you who I am." },
  { to: "/skills", name: "Skills", x: 960, say: "My workshop. Every tool I use is on the shelf in here." },
  { to: "/experience", name: "Experience", x: 1330, say: "Internships, leadership and a publication, floor by floor." },
  { to: "/projects", name: "Projects", x: 1720, say: "The arcade. Pick a project and I'll show you how it was built." },
  { to: "/portfolio", name: "Portfolio", x: 2110, say: "The gallery: my flagship project and the live demos." },
  { to: "/resume", name: "Resume", x: 2480, say: "Need the short version? My resume is in here." },
  { to: "/services", name: "Services", x: 2850, say: "Got something to build? This is the shop." },
  { to: "/contact", name: "Contact", x: 3220, say: "The radio tower. Send me a message from here." }
];
export const WORLD_W = 3560;

/* What he says on arriving at each page. */
export const arrive = {
  "/": "Down here I follow you along. Click me any time for a tip.",
  "/about": "Welcome in. That's the real me on the card. Flip it to see who you're talking to.",
  "/skills": "Pick any item and I'll tell you where I've used it.",
  "/experience": "Scroll and I'll walk you through it, newest first.",
  "/projects": "Nine builds. Filter them or open one for its case study.",
  "/portfolio": "Start with Parwarish.ai. It's my final year project and the biggest thing here.",
  "/resume": "One click gets you the PDF. The full text is below it.",
  "/services": "Choose what you need and I'll fill in the first field for you.",
  "/contact": "Email is the fastest way to reach me. The form works too.",
  case: "Here's what this one does and what it's made of.",
  404: "Hmm, nothing is built here yet. Let's head back."
};

/* Tips when he's clicked. */
export const tips = [
  "Try the terminal on the home page. Type goto projects.",
  "The sun and moon button changes the time of day in my world.",
  "Jump under the { } blocks on the home page to open my skill sets.",
  "The quest log at the top keeps track of what you've explored.",
  "I run between pages with you. The dots down here are all stops.",
  "You can also drag me along this path and drop me at a stop."
];

export const quests = [
  { id: "tour", name: "Visit all nine places", of: 9 },
  { id: "blocks", name: "Open the five skill blocks", of: 5 },
  { id: "case", name: "Read a project case study", of: 1 },
  { id: "item", name: "Inspect a skill in the workshop", of: 1 },
  { id: "term", name: "Run a terminal command", of: 1 },
  { id: "hi", name: "Say hi to mini Arslan", of: 1 }
];

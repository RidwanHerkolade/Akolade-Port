export type ProjectType = {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
  github: string;
  tools: string[];
};

export const projects: ProjectType[] = [
  {
    id: 1,
    title: "Resumee",
    description:
      "Resumee is a responsive web app that allows users to create and customize professional resumes.",
    image: "/img/res.jpg",
    link: "https://resumee-self.vercel.app/",
    github: "https://github.com/RidwanHerkolade/resumee",
    tools: ["React JS", "Tailwind CSS", "Framer Motion", "Firebase", "Sonner"],
  },
  {
    id: 2,
    title: "HubbyShop",
    description:
      "HubbyShop is an e-commerce web app where users can explore and purchase various gadgets.",
    image: "/img/hubby.jpg",
    link: "https://hubbyshop.netlify.app/",
    github: "https://github.com/RidwanHerkolade/hubby",
    tools: ["React JS", "Tailwind CSS", "Lucide React"],
  },
  {
    id: 3,
    title: "Tracker",
    description:
      "Tracker is a responsive web app that allows users to track their daily expenses and income.",
    image: "/img/yoo.jpg",
    link: "https://worktrackar.netlify.app/",
    github: "https://github.com/RidwanHerkolade/WorkTracker",
    tools: ["React JS", "Tailwind CSS", "Sonner"],
  },
  {
    id: 4,
    title: "Dashboard",
    description:
      "Dashboard is a web app that ensures secure user authentication with Firebase, supporting login, registration, and personalized user content.",
    image: "/img/dashImg.jpg",
    link: "https://dashboard-a01c9.firebaseapp.com/",
    github: "https://github.com/RidwanHerkolade/dashboards",
    tools: ["React JS", "CSS", "React Toastify", "Firebase"],
  },
  {
    id: 5,
    title: "AFRICORN",
    description:
      "AFRICORN is a responsive e-commerce web app for browsing and purchasing electronics and shoes.",
    image: "/img/image.png",
    link: "https://africorn-5x2djztv7-ridwanherkolades-projects.vercel.app/",
    github: "https://github.com/RidwanHerkolade/AFRICORN",
    tools: ["Next js", "Typescript", "Tailwind CSS", "React-icon", "Framer Motion"],
  },
  {
    id: 6,
    title: "SoS",
    description:
      "SoS is an innovative educational platform designed to deliver key information, values, and updates seamlessly.",
    image: "/img/sch.jpg",
    link: "https://sosife.netlify.app/",
    github: "https://github.com/RidwanHerkolade/SOS-app",
    tools: ["React JS", "CSS", "Material UI", "Framer Motion"],
  },
  {
    id: 7,
    title: "Kinuit",
    description:
      "Kinuit is a multipage networking web app for connecting professionals and sharing knowledge.",
    image: "/img/image1.png",
    link: "https://kin-l.netlify.app/",
    github: "https://github.com/RidwanHerkolade/kinuit-agency",
    tools: ["React JS", "Tailwind CSS", "Framer Motion", ],
  },
];
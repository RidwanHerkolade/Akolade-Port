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
    title: "EcoMart",
    description:
      "EcoMart is a responsive e-commerce web app for browsing and purchasing electronics and shoes.",
    image: "/img/ecoimg.jpg",
    link: "https://ecomarti.netlify.app/",
    github: "https://github.com/RidwanHerkolade/Ecomart",
    tools: ["React JS", "CSS", "Material UI", "Framer Motion"],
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
    title: "Keeper",
    description:
      "Keeper is a web app designed to help users manage daily tasks with create, update, and delete functionality.",
    image: "/img/keeper.jpg",
    link: "https://ridkeep.netlify.app",
    github: "https://github.com/RidwanHerkolade/Keeper-App",
    tools: ["React JS", "CSS", "Material UI"],
  },
];
import { FaFacebook, FaLinkedin, FaGithub } from "react-icons/fa";
// Navigation Links
export const navLinks = [
  { label: "About", href: "/#About" },
  { label: "Experience", href: "/#Experience" },
  { label: "Project", href: "/#Project" },
  { label: "Contact", href: "/#Contact" },
];

export const handleNav = (href: string) => {
  window.location.href = href;
};

// Social Links
export const socialLinks = [
  {
    label: "X",
    href: "https://x.com/akolade469",
    icon: FaFacebook,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lasisi/",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/RidwanHerkolade",
    icon: FaGithub,
  },
];

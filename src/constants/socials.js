import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export const socials = {
  github: "https://github.com/JallaShalini",
  linkedin: "https://www.linkedin.com/in/jallashalini812/",
  email: "jallashalinireddy@gmail.com",
  location: "Available for Remote Work",
  copyrightName: "Jalla Shalini",
  footerTagline: "Building intelligent systems & modern interfaces.",
  links: [
    {
      name: "GitHub",
      url: "https://github.com/JallaShalini",
      icon: FaGithub
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/jallashalini812/",
      icon: FaLinkedin
    },
    {
      name: "Email",
      url: "mailto:jallashalini@gmail.com",
      icon: Mail
    }
  ]
};

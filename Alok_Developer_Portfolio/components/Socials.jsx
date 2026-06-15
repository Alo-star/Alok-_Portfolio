import Link from "next/link";

import {
  RiGithubLine,
  RiLinkedinLine,
  RiMailLine,
  RiCodeSSlashLine,
  RiGlobalLine,
} from "react-icons/ri";

export const socialData = [
  {
    name: "GitHub",
    link: "https://github.com/Alo-star",
    Icon: RiGithubLine,
    highlight: true,
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/alok-chakraborty-a9292229a",
    Icon: RiLinkedinLine,
  },
  {
    name: "LeetCode",
    link: "https://leetcode.com/u/Alok_Chakraborty/",
    Icon: RiCodeSSlashLine,
  },
  {
    name: "Devfolio",
    link: "https://innovatex-gsamakaut.devfolio.co/@Alokmahi",
    Icon: RiGlobalLine,
  },
  {
    name: "Email",
    link: "mailto:chakrabortyalok812@gmail.com",
    Icon: RiMailLine,
  },
];

const Socials = () => {
  return (
    <div className="flex items-center gap-x-5 text-lg">
      {socialData.map((social, i) => (
        <Link
          key={i}
          title={social.name}
          href={social.link}
          target="_blank"
          rel="noreferrer noopener"
          className={`${
            social.highlight
              ? "bg-accent rounded-full p-[5px] hover:text-white"
              : "hover:text-accent"
          } transition-all duration-300`}
        >
          <social.Icon aria-hidden />
          <span className="sr-only">{social.name}</span>
        </Link>
      ))}
    </div>
  );
};

export default Socials;

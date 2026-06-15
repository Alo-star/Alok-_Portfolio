import { motion } from "framer-motion";
import { useState } from "react";
import CountUp from "react-countup";
import {
  FaJava,
  FaPython,
  FaAndroid,
  FaGitAlt,
  FaGithub,
  FaReact,
  FaLinux,
  FaDatabase,
  FaCode,
  FaMobileAlt,
} from "react-icons/fa";

import Avatar from "../../components/Avatar";
import Circles from "../../components/Circles";
import { fadeIn } from "../../variants";

export const aboutData = [
  {
    title: "skills",
    info: [
      {
        title: "Languages — Java, Python, SQL, XML",
        icons: [FaJava, FaPython, FaCode],
      },
      {
        title: "Web & Mobile — React, FastAPI, Android",
        icons: [FaReact, FaAndroid, FaMobileAlt],
      },
      {
        title: "Tools — Git, GitHub, Linux, Android Studio",
        icons: [FaGitAlt, FaGithub, FaLinux, FaDatabase],
      },
    ],
  },
  {
    title: "experience",
    info: [
      {
        title: "Gen AI Virtual Internship — AWS Academy & AICTE EduSkills",
        stage: "Jan – Mar 2026",
      },
      {
        title: "Java Full Stack Virtual Internship — AICTE EduSkills",
        stage: "Oct – Dec 2025",
      },
    ],
  },
  {
    title: "credentials",
    info: [
      {
        title: "B.Tech in Computer Science — JIS College of Engineering",
        stage: "2023 – 2027",
      },
      {
        title: "Higher Secondary (Pure Science) — Marh Gopalpur Sindhubala HS",
        stage: "2022 – 2023",
      },
    ],
  },
  {
    title: "achievements",
    info: [
      {
        title: "Patent Application Publication",
        stage: "2025",
      },
      {
        title: "Programming in Java — IIT Kharagpur (NPTEL)",
        stage: "2024",
      },
      {
        title: "AI Fundamentals — IBM SkillsBuild",
        stage: "2024",
      },
      {
        title: "Cyber Security Certificate",
        stage: "2024",
      },
      {
        title: "Android App Development Certificate",
        stage: "2024",
      },
      {
        title: "Open Source Achievement",
        stage: "2024",
      },
    ],
  },
];

const About = () => {
  const [index, setIndex] = useState(0);

  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left">
      <Circles />

      <motion.div
        variants={fadeIn("right", 0.2)}
        initial="hidden"
        animate="show"
        exit="hidden"
        className="hidden xl:flex absolute bottom-0 -left-[370px]"
      >
        <Avatar />
      </motion.div>

      <div className="container mx-auto h-full flex flex-col items-center xl:flex-row gap-x-6">
        {/* text */}
        <div className="flex-1 flex flex-col justify-center">
          <motion.h2
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2"
          >
            Building ideas into <span className="text-accent">reality</span>.
          </motion.h2>
          <motion.p
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            className="max-w-[500px] mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0 text-white/80"
          >
            I am a Computer Science and Engineering undergraduate at JIS College of 
            Engineering,Kalyani.. currently in my 3rd year, with interests in software development, 
            Android app development, and data engineering. I have built Android applications 
            using Java, XML, and Android Studio, including a Cricbuzz clone, and completed a 
            Data Engineering Virtual Internship with AICTE, EduSkills, and AWS Academy. 
            My technical skills include C, C++, Java, SQL, Git, GitHub, Linux, and AWS, 
            and I enjoy creating scalable, user-focused solutions.
          </motion.p>

          {/* counters */}
          <motion.div
            variants={fadeIn("right", 0.6)}
            initial="hidden"
            animate="show"
            className="hidden md:flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-8"
          >
            <div className="flex flex-1 xl:gap-x-6">
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={2} duration={5} />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Internships completed.
                </div>
              </div>

              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={2} duration={5} />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Projects built.
                </div>
              </div>

              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={6} duration={5} />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Certifications earned.
                </div>
              </div>

              <div className="relative flex-1">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  7.33
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  CGPA / 10.0
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* info tabs */}
        <motion.div
          variants={fadeIn("left", 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="hidden"
        >
          <div className="flex gap-x-4 xl:gap-x-8 mx-auto xl:mx-0 mb-4">
            {aboutData.map((item, itemI) => (
              <div
                key={itemI}
                className={`${
                  index === itemI &&
                  "text-accent after:w-[100%] after:bg-accent after:transition-all after:duration-300"
                } cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0`}
                onClick={() => setIndex(itemI)}
              >
                {item.title}
              </div>
            ))}
          </div>

          <div className="py-2 xl:py-6 flex flex-col gap-y-2 xl:gap-y-4 items-center xl:items-start">
            {aboutData[index].info.map((item, itemI) => (
              <div
                key={itemI}
                className="flex-1 flex flex-col md:flex-row max-w-max gap-x-2 items-center text-center text-white/60"
              >
                <div className="font-light mb-2 md:mb-0">{item.title}</div>
                <div className="hidden md:flex">-</div>
                <div>{item.stage}</div>
                <div className="flex gap-x-4">
                  {item.icons?.map((Icon, iconI) => (
                    <div key={iconI} className="text-2xl text-white">
                      <Icon />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;

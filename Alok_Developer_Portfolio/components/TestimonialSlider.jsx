import { FaAward, FaCertificate } from "react-icons/fa";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const certData = [
  {
    icon: FaAward,
    type: "Achievement",
    title: "Patent Application Publication",
    year: "2025",
    detail: "Recognised inventor — patent filed and published.",
  },
  {
    icon: FaAward,
    type: "Achievement",
    title: "Programming in Java — IIT Kharagpur (NPTEL)",
    year: "2024",
    detail: "Completed the elite NPTEL certification from IIT Kharagpur.",
  },
  {
    icon: FaAward,
    type: "Achievement",
    title: "Open Source Achievement",
    year: "2024",
    detail: "Recognised for open source contributions on GitHub — SWOC, OSCG & Apertre 3.0.",
  },
  {
    icon: FaCertificate,
    type: "Certification",
    title: "Artificial Intelligence Fundamentals",
    year: "2024",
    detail: "IBM SkillsBuild — AI foundations, machine learning, and applications.",
  },
  {
    icon: FaCertificate,
    type: "Certification",
    title: "Gen AI Virtual Internship",
    year: "2026",
    detail: "AWS Academy & AICTE EduSkills — NLP, ML, Generative AI.",
  },
  {
    icon: FaCertificate,
    type: "Certification",
    title: "Android App Development",
    year: "2024",
    detail: "Hands-on Android development with Java and XML.",
  },
  {
    icon: FaCertificate,
    type: "Certification",
    title: "Cyber Security Certificate",
    year: "2024",
    detail: "Foundations of cybersecurity principles and practices.",
  },
];

const TestimonialSlider = () => {
  return (
    <Swiper
      navigation
      pagination={{ clickable: true }}
      modules={[Navigation, Pagination]}
      className="h-[400px]"
    >
      {certData.map((item, i) => (
        <SwiperSlide key={i}>
          <div className="flex flex-col items-center md:flex-row gap-x-8 h-full px-16">
            {/* icon + type */}
            <div className="w-full max-w-[300px] flex flex-col xl:justify-center items-center relative mx-auto xl:mx-0">
              <div className="flex flex-col justify-center text-center">
                <div className="mb-4 mx-auto text-6xl text-accent/60">
                  <item.icon />
                </div>
                <div className="text-lg font-semibold">{item.type}</div>
                <div className="text-[12px] uppercase font-extralight tracking-widest text-accent">
                  {item.year}
                </div>
              </div>
            </div>

            {/* title + detail */}
            <div className="flex-1 flex flex-col justify-center before:w-[1px] xl:before:bg-white/20 xl:before:absolute xl:before:left-0 xl:before:h-[200px] relative xl:pl-20">
              <div className="mb-4 text-2xl font-bold">{item.title}</div>
              <div className="xl:text-lg text-center md:text-left text-white/70">
                {item.detail}
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default TestimonialSlider;
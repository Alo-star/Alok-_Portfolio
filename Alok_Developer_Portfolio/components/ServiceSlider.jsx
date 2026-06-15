import {
  RxDesktop,
  RxMobile,
  RxMagicWand,
  RxTable,
  RxRocket,
  RxArrowTopRight,
} from "react-icons/rx";
import { FaHeartbeat } from "react-icons/fa";
import { FreeMode, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const serviceData = [
  {
    Icon: RxDesktop,
    title: "Full-Stack Development",
    description:
      "End-to-end web apps with React/Next.js frontends and Python FastAPI backends connected to PostgreSQL or Firebase.",
  },
  {
    Icon: RxMobile,
    title: "Android Development",
    description:
      "Native Android apps using Java and XML layouts, with ConstraintLayout UI — including Cricbuzz-style interfaces.",
  },
  {
    Icon: FaHeartbeat,
    title: "IoT & Health Systems",
    description:
      "Real-time health monitoring with Arduino, ESP32, Firebase Firestore, and live ECG dashboards — like HEALCONNECT.",
  },
  {
    Icon: RxMagicWand,
    title: "AI & Generative AI",
    description:
      "Applying NLP, Machine Learning, and LLM foundations to build intelligent systems and AI-powered BI dashboards.",
  },
  {
    Icon: RxTable,
    title: "Database & SQL",
    description:
      "Designing and querying relational databases — PostgreSQL, SQLite, MySQL — and real-time NoSQL via Firebase Firestore.",
  },
  {
    Icon: RxRocket,
    title: "DSA & Problem Solving",
    description:
      "Strong foundation in Data Structures, Algorithms, system design — with active practice on LeetCode.",
  },
];

const ServiceSlider = () => {
  return (
    <Swiper
      breakpoints={{
        320: { slidesPerView: 1, spaceBetween: 15 },
        640: { slidesPerView: 3, spaceBetween: 15 },
      }}
      pagination={{ clickable: true }}
      modules={[FreeMode, Pagination]}
      freeMode
      className="h-[240px] sm:h-[340px]"
    >
      {serviceData.map((item, i) => (
        <SwiperSlide key={i}>
          <div className="bg-[rgba(65,47,123,0.15)] h-max rounded-lg px-6 py-8 flex sm:flex-col gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-[rgba(89,65,169,0.15)] transition-all duration-300">
            <div className="text-4xl text-accent mb-4">
              <item.Icon aria-hidden />
            </div>
            <div className="mb-8">
              <div className="mb-2 text-lg">{item.title}</div>
              <p className="max-w-[350px] leading-normal text-white/70">
                {item.description}
              </p>
            </div>
            <div className="text-3xl">
              <RxArrowTopRight
                className="group-hover:rotate-45 group-hover:text-accent transition-all duration-300"
                aria-hidden
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ServiceSlider;

import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const workSlides = {
  slides: [
    {
      images: [
        {
          title: "Datawrapper — AI BI Dashboard",
          desc: "React · FastAPI · OpenRouter LLM · SQLite · Recharts",
          badge: "AI • NLP",
          color: "from-[#4a22bd] to-[#e838cc]",
          link: "https://github.com/Alo-star",
          features: ["Natural Language → Charts", "CSV Upload", "AI Insights", "Dark/Light Mode"],
        },
        {
          title: "Cricbuzz Clone",
          desc: "Android · Java · XML · ConstraintLayout",
          badge: "Android",
          color: "from-[#1a6b3c] to-[#2ecc71]",
          link: "https://github.com/Alo-star",
          features: ["Live Match UI", "Score Display", "Java + XML", "Material Design"],
        },
        {
          title: "HEALCONNECT 🩺",
          desc: "React · Firebase · Arduino · ESP32 · Firestore",
          badge: "IoT • Open Source",
          color: "from-[#0a3d62] to-[#1e90ff]",
          link: "https://github.com/Alo-star/HEALCONNECT",
          features: ["Real-time ECG", "Multi-role Auth", "Emergency Alerts", "SWOC • OSCG • Apertre"],
        },
      ],
    },
  ],
};

const WorkSlider = () => {
  return (
    <Swiper
      spaceBetween={10}
      pagination={{ clickable: true }}
      modules={[Pagination]}
      className="h-[280px] sm:h-[480px]"
    >
      {workSlides.slides.map((slide, i) => (
        <SwiperSlide key={i}>
          <div className="grid grid-cols-3 gap-4 h-full">
            {slide.images.map((item, imageI) => (
              <div
                className="relative rounded-lg overflow-hidden flex flex-col items-center justify-center group cursor-pointer"
                key={imageI}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-20 group-hover:opacity-50 transition-all duration-700`}
                  aria-hidden
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-l ${item.color} opacity-0 group-hover:opacity-75 transition-all duration-700`}
                  aria-hidden
                />
                <div className="relative z-10 text-center px-4 group-hover:opacity-0 transition-opacity duration-300">
                  <div className="inline-block text-[10px] uppercase tracking-widest bg-white/10 border border-white/20 rounded-full px-2 py-0.5 mb-3 text-accent">
                    {item.badge}
                  </div>
                  <div className="text-base sm:text-lg font-bold mb-1 leading-tight">{item.title}</div>
                  <div className="text-xs text-white/60">{item.desc}</div>
                </div>
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <ul className="text-xs sm:text-sm space-y-1 mb-4 text-center">
                    {item.features.map((f, fi) => (
                      <li key={fi} className="text-white/90">✓ {f}</li>
                    ))}
                  </ul>
                  <Link
                    href={item.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-x-1 text-[11px] tracking-[0.2em] border border-white/40 rounded-full px-3 py-1 hover:border-white transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    VIEW ON GITHUB <BsArrowRight className="text-sm" aria-hidden />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default WorkSlider;
import { motion } from "framer-motion";

import Bulb from "../../components/Bulb";
import Circles from "../../components/Circles";
import WorkSlider from "../../components/WorkSlider";
import { fadeIn } from "../../variants";

const Work = () => {
  return (
    <div className="h-full bg-primary/30 py-36 flex items-center">
      <Circles />
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-x-8">
          <div className="text-center flex xl:w-[30vw] flex-col lg:text-left mb-4 xl:mb-0">
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 xl:mt-12"
            >
              My <span className="text-accent">projects.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-2 max-w-[400px] mx-auto lg:mx-0 text-white/70"
            >
              3 projects spanning AI dashboards, Android apps, and IoT health systems.
              Hover each card to see features.
            </motion.p>

            {/* project quick-list */}
            <motion.ul
              variants={fadeIn("up", 0.45)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-5 max-w-[400px] mx-auto lg:mx-0 text-sm space-y-1 text-white/60 text-left"
            >
              <li><span className="text-accent">01.</span> Datawrapper — AI BI Dashboard</li>
              <li><span className="text-accent">02.</span> Cricbuzz Clone — Android</li>
              <li><span className="text-accent">03.</span> HEALCONNECT — IoT Health System</li>
            </motion.ul>

            <motion.a
              href="https://github.com/Alo-star"
              target="_blank"
              rel="noreferrer"
              variants={fadeIn("up", 0.5)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="btn rounded-full border border-accent text-accent px-5 py-2 text-sm self-center lg:self-start hover:bg-accent hover:text-primary transition-all duration-300 w-max"
            >
              View All on GitHub →
            </motion.a>
          </div>

          <motion.div
            variants={fadeIn("down", 0.6)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="w-full xl:max-w-[65%]"
          >
            <WorkSlider />
          </motion.div>
        </div>
      </div>
      <Bulb />
    </div>
  );
};

export default Work;

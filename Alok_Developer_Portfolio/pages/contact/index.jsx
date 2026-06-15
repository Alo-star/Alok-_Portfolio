import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import { fadeIn } from "../../variants";
import { useState } from "react";

const Contact = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsLoading(true);

    const myForm = event.target;
    const formData = new FormData(myForm);

    fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData).toString(),
    })
      .then((res) => {
        if (res.status === 200) {
          setSent(true);
          myForm.reset();
        } else {
          alert("Something went wrong. Please email me directly at chakrabortyalok812@gmail.com");
        }
      })
      .catch(() => alert("Something went wrong. Please email me directly."))
      .finally(() => setIsLoading(false));
  };

  return (
    <div className="h-full bg-primary/30">
      <div className="container mx-auto py-32 text-center xl:text-left flex items-center justify-center h-full">
        <div className="flex flex-col w-full max-w-[700px]">
          <motion.h2
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2 text-center mb-2"
          >
            Let's <span className="text-accent">connect.</span>
          </motion.h2>
          <motion.p
            variants={fadeIn("up", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="text-center text-white/60 mb-10"
          >
            Open to internships, developer roles, and collaborations. Reach out!
            <br />
            <span className="text-accent">chakrabortyalok812@gmail.com</span> · +91 9932892957 · Kolkata, WB
          </motion.p>

          {sent ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-accent text-xl py-12"
            >
              ✓ Message sent! I'll get back to you soon.
            </motion.div>
          ) : (
            <motion.form
              variants={fadeIn("up", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="flex-1 flex flex-col gap-6 w-full mx-auto"
              onSubmit={handleSubmit}
              autoComplete="off"
              name="contact"
            >
              <div className="flex gap-x-6 w-full">
                <input type="hidden" name="form-name" value="contact" />
                <input type="text" name="name" placeholder="Name" className="input" disabled={isLoading} required />
                <input type="email" name="email" placeholder="E-mail" className="input" disabled={isLoading} required />
              </div>
              <input type="text" name="subject" placeholder="Subject" className="input" disabled={isLoading} required />
              <textarea name="message" placeholder="Message..." className="textarea" disabled={isLoading} required />
              <button
                type="submit"
                className="btn rounded-full border border-white/50 max-w-[170px] px-8 transition-all duration-300 flex items-center justify-center overflow-hidden hover:border-accent group"
                disabled={isLoading}
              >
                <span className="group-hover:-translate-y-[120%] group-hover:opacity-0 transition-all duration-500">
                  {isLoading ? "Sending..." : "Let's talk"}
                </span>
                <BsArrowRight
                  className="-translate-y-[120%] opacity-0 group-hover:flex group-hover:-translate-y-0 group-hover:opacity-100 transition-all duration-300 absolute text-[22px]"
                  aria-hidden
                />
              </button>
            </motion.form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;

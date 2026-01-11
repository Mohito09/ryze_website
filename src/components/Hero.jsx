import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

function Hero() {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="px-10 py-24 text-center bg-gray-50"
    >
      <motion.h1
        variants={itemVariants}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-bold mb-6"
      >
        AI-powered growth for modern businesses
      </motion.h1>

      <motion.p
        variants={itemVariants}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-gray-600 max-w-2xl mx-auto mb-8"
      >
        Automate outreach, manage leads, and scale conversions with Ryze.
      </motion.p>

      <motion.div
        variants={itemVariants}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex justify-center gap-4"
      >
        <button className="bg-black text-white px-6 py-3 rounded
                           hover:bg-gray-800 transition">
          Get Started
        </button>
        <button className="border px-6 py-3 rounded
                           hover:bg-gray-100 transition">
          Book a Demo
        </button>
      </motion.div>
    </motion.section>
  );
}

export default Hero;


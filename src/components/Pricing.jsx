import { motion } from "framer-motion";
import { useState } from "react";


const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

function Pricing() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const plans = [
    {
      name: "Starter",
      price: "Free",
      features: ["Basic automation", "Limited analytics"],
    },
    {
      name: "Pro",
      price: "$29/mo",
      features: ["Advanced automation", "Full analytics", "Priority support"],
    },
    {
      name: "Enterprise",
      price: "Custom",
      features: ["Custom workflows", "Dedicated support"],
    },
  ];

  // Centralized hover animation logic
  const getCardAnimation = (index) => ({
    opacity:
      hoveredIndex === null
        ? 1
        : hoveredIndex === index
        ? 1
        : 0.6,
    scale: hoveredIndex === index ? 1.05 : 1,
  });

  return (
    <section className="px-10 py-20">
      {/* Section Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-center mb-12"
      >
        Simple, transparent pricing
      </motion.h2>

      {/* Pricing Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            variants={cardVariants}
            transition={{ duration: 0.4, ease: "easeOut" }}
            animate={getCardAnimation(index)}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="border p-8 rounded-lg text-center
                       transition-shadow hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold mb-2">
              {plan.name}
            </h3>

            <p className="text-3xl font-bold mb-4">
              {plan.price}
            </p>

            <ul className="text-gray-600 mb-6 space-y-2">
              {plan.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>

            <button
              className="bg-black text-white px-4 py-2 rounded
                         hover:bg-gray-800 transition"
            >
              Get Started
            </button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Pricing;


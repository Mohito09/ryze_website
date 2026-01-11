import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

function Features() {
  const features = [
    {
      title: "AI Automation",
      description:
        "Automate outreach and follow-ups using intelligent AI workflows.",
    },
    {
      title: "Smart Analytics",
      description:
        "Track performance, analyze leads, and make data-driven decisions.",
    },
    {
      title: "Lead Management",
      description:
        "Organize, segment, and nurture leads from a single dashboard.",
    },
  ];

  return (
    <section className="px-10 py-20">
      {/* Heading Animation */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-center mb-12"
      >
        Powerful features to scale your growth
      </motion.h2>

      {/* Cards Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            transition={{ duration: 0.6 }}
            className="border p-6 rounded-lg text-center
                       hover:shadow-lg hover:-translate-y-1
                       transition"
          >
            <h3 className="text-xl font-semibold mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-600">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Features;

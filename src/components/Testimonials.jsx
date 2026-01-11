import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

function Testimonials() {
  const testimonials = [
    {
      name: "Alex Johnson",
      role: "Startup Founder",
      feedback:
        "Ryze helped us automate our outreach and increased conversions within weeks.",
    },
    {
      name: "Priya Sharma",
      role: "Marketing Manager",
      feedback:
        "The analytics and lead management features are extremely intuitive.",
    },
  ];

  return (
    <section className="px-10 py-20 bg-gray-50">
      {/* Section Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-center mb-12"
      >
        What our users say
      </motion.h2>

      {/* Testimonials Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
      >
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -6 }}
            className="bg-white p-6 rounded-lg shadow
                       hover:shadow-lg transition"
          >
            <p className="text-gray-600 mb-4">
              “{item.feedback}”
            </p>
            <h4 className="font-semibold">{item.name}</h4>
            <span className="text-sm text-gray-500">
              {item.role}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Testimonials;


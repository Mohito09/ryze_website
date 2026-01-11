import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";

function FeaturesPage() {
  return (
    <>
      <Header />

      <section className="px-10 py-20">
        {/* Page Heading Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold mb-6">
            Powerful features built for growth
          </h1>

          <p className="text-gray-600 max-w-2xl mb-10">
            Ryze provides end-to-end AI-driven tools to automate, analyze,
            and optimize your growth workflows.
          </p>
        </motion.div>

        {/* Feature Blocks */}
        <div className="space-y-10">
          {[
            {
              title: "AI Automation",
              desc:
                "Automate repetitive tasks and outreach using intelligent workflows.",
            },
            {
              title: "Smart Analytics",
              desc:
                "Gain insights into user behavior and performance metrics.",
            },
            {
              title: "Lead Management",
              desc:
                "Manage and nurture leads efficiently from one platform.",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <h3 className="text-xl font-semibold mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default FeaturesPage;


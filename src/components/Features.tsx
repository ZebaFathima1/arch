import { motion } from "framer-motion";
import { Github, Code, Zap, Users } from "lucide-react";

const features = [
  {
    icon: Github,
    title: "Real GitHub Bug-Fix Training",
    description:
      "Trained on millions of real-world bug fixes from GitHub repositories.",
  },
  {
    icon: Code,
    title: "Multi-Language Support",
    description:
      "Supports JavaScript, Python, Java, C++, and more programming languages.",
  },
  {
    icon: Zap,
    title: "AI-Powered Patch Generation",
    description:
      "Advanced AI models generate accurate, context-aware code fixes.",
  },
  {
    icon: Users,
    title: "Developer-Friendly",
    description: "Intuitive interface designed specifically for developers.",
  },
];

export default function Features() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 large-heading accent-cyan">
          Why Choose AutoFixX?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              className="glass rounded-lg p-6 text-center"
            >
              <feature.icon size={48} className="mx-auto mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

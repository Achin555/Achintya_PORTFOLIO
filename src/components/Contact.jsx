import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-b from-gray-900 to-black text-center">

      <h2 className="text-3xl font-bold text-white">
        Contact
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p className="mt-6 text-gray-400">
          Open to opportunities and collaborations.
        </p>

        <p className="mt-4 text-blue-400">
          achintyamisra55@gmail.com
        </p>

        <div className="mt-6 space-x-6">
          <a href="https://github.com/Achin555" target="_blank" className="hover:text-blue-400">
            GitHub
          </a>
          <a href="https://linkedin.com/in/achintya-misra-943648222" target="_blank" className="hover:text-blue-400">
            LinkedIn
          </a>
        </div>
      </motion.div>

    </section>
  );
}
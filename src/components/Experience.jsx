import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-gradient-to-b from-black to-gray-900">

      <h2 className="text-3xl font-bold text-center text-white">
        Experience
      </h2>

      <div className="mt-12 max-w-4xl mx-auto space-y-8">

        {/* 🔥 Software Engineer */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-semibold text-white">
            Software Engineer — Fortune Tech (IT & ITES) Pvt. Ltd.
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            Jul 2025 – Present | Remote
          </p>

          <ul className="mt-4 list-disc list-inside text-gray-300 space-y-2">
            <li>Contributed to backend development of a UK-based Warehouse Management System (WMS)</li>
            <li>Designed and implemented RESTful APIs using Golang</li>
            <li>Integrated backend services with frontend applications</li>
            <li>Implemented business logic and handled database interactions</li>
            <li>Debugged production issues and improved system stability</li>
            <li>Collaborated with frontend (React), QA, and product teams</li>
          </ul>
        </motion.div>

        {/* 🔥 TagTaste Internship */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-semibold text-white">
            Research Intern — TagTaste Foods Pvt. Ltd.
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            Jun 2024 – Jul 2024 | Remote
          </p>

          <ul className="mt-4 list-disc list-inside text-gray-300 space-y-2">
            <li>Led a team of 4 interns to develop TagTaste Learning platform</li>
            <li>Conducted market research on e-learning platforms and business models</li>
            <li>Recommended technical stack and feature roadmap</li>
          </ul>
        </motion.div>

        {/* 🔥 DRDO Internship */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-semibold text-white">
            Project Intern — DYSL-AI (DRDO)
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            Jun 2024 – Jul 2024 | Remote
          </p>

          <ul className="mt-4 list-disc list-inside text-gray-300 space-y-2">
            <li>Worked on Automatic Speech Recognition (ASR) systems</li>
            <li>Evaluated model performance using Character Error Rate (CER)</li>
            <li>Used LibriSpeech and NPTEL datasets for benchmarking</li>
          </ul>
        </motion.div>

        {/* Corizo */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-semibold text-white">
            Web Development Intern — Corizo
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            Feb 2024 – Apr 2024 | Remote
          </p>

          <ul className="mt-4 list-disc list-inside text-gray-300 space-y-2">
            <li>Built responsive web applications using ReactJS</li>
            <li>Integrated REST APIs for dynamic data handling</li>
          </ul>
        </motion.div>

        {/* YHills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-semibold text-white">
            AI Intern (Trainee) — YHills
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            Jul 2023 – Aug 2023 | Remote
          </p>

          <ul className="mt-4 list-disc list-inside text-gray-300 space-y-2">
            <li>Worked on machine learning models and datasets</li>
            <li>Gained hands-on exposure to AI and data science workflows</li>
          </ul>
        </motion.div>

      </div>

    </section>
  );
}
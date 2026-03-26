import { motion } from "framer-motion";

const projects = [
  {
    title: "XAI Brain Tumor Classification",
    desc: "Developed explainable AI model using LIME & Grad-CAM achieving 90%+ accuracy.",
    link: "https://github.com/Achin555/Deployment-of-XAI-for-Transparent-Decision-Making"
  },
  {
    title: "Speech Recognition Pipeline",
    desc: "Built ASR pipelines using Whisper achieving CER of 0.1681.",
    link: "https://github.com/Achin555/Automatic-Speech-Recogniton-CER-Calculation-"
  },
  {
    title: "Multisensory Fusion App",
    desc: "Multimodal AI system using GPT-2 and Stable Diffusion.",
    link: "https://github.com/ManTiw/MultisensoryFusion"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-gradient-to-b from-gray-900 to-black">

      <h2 className="text-3xl font-bold text-center text-white">
        Projects
      </h2>

      <div className="mt-12 grid md:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="p-6 bg-gray-900 border border-gray-700 rounded-xl shadow-lg hover:shadow-blue-500/30 transition hover:-translate-y-2"
          >
            <h3 className="text-lg font-semibold text-white">{p.title}</h3>
            <p className="text-gray-400 mt-3">{p.desc}</p>

            <a href={p.link} target="_blank" className="text-blue-400 mt-4 inline-block">
              View Project →
            </a>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
import { RevealOnScroll } from "../RevealOnScroll";

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-center text-sky-600">
            {" "}
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-white/10 hover:translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2">
                InterviewIQ – AI Interview Simulation Platform{" "}
              </h3>
              <p className="text-gray-300 mb-4">
                Developed a full‑stack platform enabling users to seamlessly
                create accounts, authenticate via Google (Firebase OAuth),
                upload resumes, and engage in role‑based interview simulations.
                Integrated OpenRouter AI to enable dynamic interview
                simulations, resume‑driven skill extraction, and automated
                evaluation of candidate responses. Designed a performance
                analytics dashboard using Recharts for trend graphs and
                react‑circular‑progressbar for score indicators, with reports
                downloadable in PDF format via jsPDF + jspdf‑autotable.
                Implemented MongoDB Atlas for secure storage of user data and
                interview history, and added a flexible pricing system with
                Razorpay payment gateway for purchasing credits across Free,
                Starter, and Pro plans. Enhanced UI/UX through responsive
                design, interactive animations with Framer Motion, intuitive
                iconography via React Icons, and robust state management with
                Redux supported by Axios for efficient API communication.
              </p>
              <div>
                {["MongoDB", "Express.js", "React", "Node.js"].map(
                  (tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>
              <div className="flex justify-between ite">
                <a
                  href="https://github.com/SupriyaSharma-git/interviewIQ"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  {" "}
                  View Peoject ➡️
                </a>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-white/10 hover:translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2">
                GenUI – AI Component Generator
              </h3>
              <p className="text-gray-300 mb-4">
                Developed an AI‑powered front‑end platform that generates clean,
                responsive UI components by leveraging Google GenAI (Gemini API)
                based on user prompts and selected frameworks. Integrated Monaco
                Editor to provide an in‑browser coding environment with syntax
                highlighting, tabbed views, and real‑time editing for generated
                code. Implemented productivity features including code copy,
                file download, live preview, and full‑screen rendering to
                streamline developer workflows. Enhanced UI/UX with responsive
                layouts, interactive elements via React‑Select, iconography
                through React Icons, and smooth feedback using Toastify
                notifications and ClipLoader spinners.
              </p>
              <div>
                {["React", "Google GenAI"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between ite">
                <a
                  href="https://github.com/SupriyaSharma-git/flexiui-ai"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  {" "}
                  View Peoject ➡️
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default Projects;

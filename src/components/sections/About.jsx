import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const frontendSkills = [
    "React",
    "Typescript",
    "JavaScript",
    "HTML",
    "CSS",
    "c",
    "c++",
    "Daisy UI",
    "GitHub"
  ];
  const backendSkills = ["Node.js", "MongoDB", "express js", "MySQL", "Microsoft SQL Server", "REST APIs", "Postman", "Linux"];
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            {" "}
            About Me
          </h2>
          <div className="glass rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
            <p className="text-gray-300 mb-6">
              My focus is on designing interfaces that are clean, responsive,
              and interactive, ensuring an exceptional user experience across
              all devices. Whether it's developing sleek UI components,
              optimizing performance, or keeping up with the latest trends in
              web design, I thrive in bringing creative visions to life with
              precision and efficiency. Always learning, always building—let’s
              create something amazing!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl p-6 hover:translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {frontendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl p-6 hover:translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  {backendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-xl border-white/10 border hover:translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">🏫Education</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  <strong>BSC in Information Technology (IT)</strong> - Mumbai
                  University [2023-2026]
                </li>
                <li>Relevant Coursework: web development</li>
              </ul>
            </div>
            <div className="p-6 rounded-xl border-white/10 border hover:translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">👜 Work Experience</h3>
              <div className="space-y-4 text-gray-100">
                <div>
                  <h4 className="font-semibold">
                    BSc IT Graduate | Full‑Stack MERN Developer Thane, India
                  </h4>{" "}
                  <p>
                    <br/>
                    Fresher Focused on mastering the MERN stack and building
                    scalable web applications through project‑based learning and
                    strong fundamentals of software engineering. 
                    <br/>
                    <br/>
                    Actively developing technical proficiency in system architecture, API
                    design, and containerization while preparing for
                    postgraduate studies in Computer Science. 
                    <br/>
                    <br/>
                    Applyingtheoretical knowledge from the BSc IT curriculum to
                    real‑world scenarios by creating complex, full‑stack
                    open‑source projects.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};


const competenceGroups = [
  {
    title: "Développement Frontend",
    description: "Création d'interfaces Web modernes et responsive.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Développement Backend",
    description: "Développement de fonctionnalités et d'API.",
    technologies: [
      "Node.js",
      "Express.js",
      "C# / .NET",
      "API REST",
    ],
  },
  {
    title: "Bases de données",
    description: "Conception, gestion et manipulation des données.",
    technologies: [
      "SQL",
      "SQL Server",
      "MySQL",
      "PostgreSQL",
      "Prisma",
      "Firebase",
    ],
  },
  {
    title: "Développement Mobile",
    description: "Création d'applications pour appareils mobiles.",
    technologies: [
      "React Native",
      "Expo",
      "SwiftUI",
      "Core Data",
    ],
  },
  {
    title: "Outils de développement",
    description: "Outils utilisés pour développer et gérer mes projets.",
    technologies: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Visual Studio",
      "Xcode",
    ],
  },
  {
    title: "Soutien informatique",
    description: "Maintenance, assistance et résolution de problèmes.",
    technologies: [
      "Maintenance informatique",
      "Dépannage PC",
      "Support utilisateurs",
      "Réparation Android",
      "Configuration d'équipements",
    ],
  },
];

export default function Competences() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="max-w-6xl mx-auto px-6 py-20">

        <div className="mb-12">
          <p className="text-blue-400 font-semibold mb-3">
            MON SAVOIR-FAIRE
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Mes compétences
          </h1>

          <p className="text-slate-300 text-lg max-w-3xl leading-relaxed">
            Découvrez les technologies, langages de programmation
            et outils que j'utilise dans mes projets informatiques,
            ainsi que mes compétences en soutien technique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {competenceGroups.map((group) => (
            <article
              key={group.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition-colors"
            >
              <h2 className="text-xl font-bold text-blue-400 mb-3">
                {group.title}
              </h2>

              <p className="text-slate-400 mb-6">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-950 text-blue-300 border border-blue-900 px-3 py-2 rounded-lg text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

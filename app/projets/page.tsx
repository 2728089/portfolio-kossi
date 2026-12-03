
import Link from "next/link";


const projects = [
  {
    title: "CascadeTogo — Site touristique",
    category: "Développement Web",
    description:
      "Conception d'un site touristique présentant les cascades et attractions de la région des Plateaux au Togo. Le site comprend une galerie interactive, des descriptions détaillées et un formulaire de contact.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "EmailJS",
    ],
  },
  {
    title: "Application de gestion des tâches",
    category: "Développement Web Backend",
    description:
      "Développement d'une application de suivi des tâches avec les fonctionnalités CRUD : création, consultation, modification et suppression des tâches.",
    technologies: [
      "Node.js",
      "Express.js",
      "Handlebars",
      "Prisma",
    ],
  },
  {
    title: "HikingApp — Application iOS",
    category: "Développement Mobile",
    description:
      "Développement d'une application iOS de randonnée intégrant une carte interactive, la géolocalisation et la gestion de points d'intérêt avec stockage local des données.",
    technologies: [
      "SwiftUI",
      "MapKit",
      "Core Data",
    ],
  },
];


export default function Projets() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="max-w-6xl mx-auto px-6 py-20">

        <div className="mb-12">
          <p className="text-blue-400 font-semibold mb-3">
            MES RÉALISATIONS
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Mes projets
          </h1>

          <p className="text-slate-300 text-lg max-w-3xl">
            Découvrez une sélection de mes projets en
            développement Web, mobile et logiciel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition-colors"
            >
              <p className="text-blue-400 text-sm font-semibold mb-3">
                {project.category}
              </p>

              <h2 className="text-2xl font-bold mb-4">
                {project.title}
              </h2>

              <p className="text-slate-300 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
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

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-4">
            Intéressé par mon profil ?
          </h2>

          <Link
            href="/contact"
            className="inline-block bg-blue-500 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
          >
            Me contacter
          </Link>
        </div>

      </section>
    </main>
  );
}

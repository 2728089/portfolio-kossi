
import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6 py-20">

        {/* Présentation */}
        <section className="mb-16">
          <p className="text-blue-400 mb-3">MON PROFIL</p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            À propos de moi
          </h1>

          <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">
            Je suis Kossi Amen ADZOYI, développeur junior diplômé
            en programmation informatique du Collège La Cité.

            Passionné par les technologies, je développe des
            applications Web, mobiles et logicielles. Je possède
            également des compétences pratiques en soutien
            informatique et en maintenance d'équipements.
          </p>
        </section>

        {/* Domaines d'intervention */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">
            Mes domaines d'intervention
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <article className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-blue-400 mb-4">
                Développement informatique
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Conception d'applications Web, mobiles et logicielles,
                création d'interfaces utilisateur, gestion de bases
                de données et développement de fonctionnalités.
              </p>
            </article>

            <article className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-blue-400 mb-4">
                Soutien technique
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Maintenance informatique, dépannage d'ordinateurs,
                réparation d'appareils Android, installation de
                systèmes de vidéosurveillance et configuration
                d'équipements.
              </p>
            </article>

          </div>
        </section>

        {/* Formation */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">
            Mon parcours
          </h2>

          <div className="border-l-4 border-blue-500 pl-6">
            <p className="text-blue-400 font-semibold mb-2">
              Collège La Cité
            </p>
            <h3 className="text-xl font-bold mb-3">
              DEC en programmation informatique
            </h3>
            <p className="text-slate-300 leading-relaxed max-w-3xl">
              Cette formation m'a permis de développer des
              compétences en programmation, développement
              d'applications, bases de données et conception
              de solutions informatiques.
            </p>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex flex-wrap gap-4">
          <Link
            href="/projets"
            className="bg-blue-500 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
          >
            Découvrir mes projets
          </Link>

          <Link
            href="/contact"
            className="border border-blue-500 hover:bg-blue-900 px-6 py-3 rounded-lg font-semibold"
          >
            Me contacter
          </Link>
        </div>

      </div>
    </main>
  );
}

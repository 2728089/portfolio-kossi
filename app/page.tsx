import Link from "next/link";

const technologies = [
    "react",
    "nextjs",
    "tailwindcss",
    "typescript",
    "javascript",
    "html",
    "css",
    "nodejs",
    "expressjs",
    "mongodb",
    "mysql",
    "postgresql",
    "git",
    "github",
    "docker",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
        <p className="text-blue-400 text-lg max-w-6xl mb-4 ">
          Bonjour et bienvenue !
          Je suis:
        </p>
        
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Kossi Amen ADZOYI
        </h1>
        
        <p className="text-blue-400 text-lg max-w-2xl mb-4  ">
          Développeur junior (Web, Mobile & Logiciel)
          et soutien informatique
        </p>
        
        <p className="text-lg max-w-2xl mb-4 ">
          Diplômé en programmation informatique du Collège La Cité,
          je développe des applications Web, mobiles et logicielles.
          Je possède également des compétences en soutien technique,
          maintenance informatique, réparation d'appareils et
          configuration d'équipements.
        </p>
        
        <div className="flex flex-wrap gap-4 mt-6">
        
          <Link className="bg-blue-500 hover:bg-blue-700 
          text-white font-bold px-4 py-2 rounded"
            href="/projets">
            Voir mes projets
          </Link>
          <Link className="border border-blue-500 
          hover:bg-blue-700 text-white font-bold px-4 py-2 rounded"
            href="/contact">
            Me contacter
          </Link>
          </div>
        </div>
       
      <div className="min-h-72 rounded-2xl border border-blue-500 
        bg-slate-900 flex flex-col p-6 gap-4">
          
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>
          
            <span className="text-slate-400 text-sm">
              developer.tsx
            </span>
          </div>
          
          <div className="flex items-center justify-between border-b border-slate-700"/>
          
        <p className="text-green-400">
          // Développeur passionné 
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
          Hello, World!
          </h2>
        <p className="text-lg max-w-2xl text-white">
          Je transforme les idées en applications Web, mobiles et logicielles. 
            Je suis également compétent en soutien technique, maintenance informatique,
            réparation d'appareils et configuration d'équipements.
          </p>
          
            <div className="flex flex-wrap gap-2 mt-4">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
            
        </div>
      </section>
    </main>
  );
}

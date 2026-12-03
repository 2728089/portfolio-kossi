"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { navigation } from "../../data/navigation";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div>
        <button type="button" onClick={() => setIsOpen(previous => !previous)}
            className="text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"    
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}>
            {isOpen ? "✕" : "☰"}
        </button>  
        {isOpen && (
            <div className="absolute top-full right-0 z-50 mt-2 w-64 bg-slate-950 text-white rounded-lg p-4 flex flex-col gap-4 shadow-lg">       
                {navigation.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={pathname === item.href ? "text-blue-400" : "text-white"}
                    aria-current={pathname === item.href ? "page" : undefined}
                    >
                    {item.label}
                </Link>
                ))}

                <Link href="/cv/cv.pdf" download
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-center"
                      onClick={() => setIsOpen(false)}> 
                     CV
                </Link>
            </div>
        )}
    </div>
  );
}
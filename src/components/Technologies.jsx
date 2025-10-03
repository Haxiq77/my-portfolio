import React, { useEffect, useRef, useState } from "react";
import { FaReact } from "react-icons/fa";
import { SiTailwindcss, SiVite, SiJavascript, SiNodedotjs, SiMongodb } from "react-icons/si";



const techs = [
  { id: "react", icon: <FaReact />, name: "React", color: "#61DBFB" }, // React blue
  { id: "tailwind", icon: <SiTailwindcss />, name: "Tailwind CSS", color: "#38BDF8" }, // Tailwind cyan
  { id: "vite", icon: <SiVite />, name: "Vite", color: "#646CFF" }, // Vite purple
  { id: "js", icon: <SiJavascript />, name: "JavaScript", color: "#F7DF1E" }, // JS yellow
  { id: "node", icon: <SiNodedotjs />, name: "Node.js", color: "#339933" }, // Node green
  { id: "mongo", icon: <SiMongodb />, name: "MongoDB", color: "#47A248" }, // Mongo green
];

const Technologies = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 } // fire when 20% of section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <div
      className="border-t border-t-black bg-gray-950 text-white py-20"
      id="technologies"
      ref={sectionRef}
    >
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-extrabold text-center mb-12">
          Technologies
        </h2>

       {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-10 text-center">
          {techs.map((tech) => (
            <div key={tech.id} className="flex flex-col items-center">
              <div
                className={
                  "text-6xl transition-all duration-500 " +
                  (inView
                    ? "animate-bounce opacity-100 scale-100"
                    : "opacity-40 scale-90")
                }
                style={{ color: tech.color }} // 👈 brand color applied here
              >
                {tech.icon}
              </div>
              <p className="mt-2 text-sm text-gray-300">{tech.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Technologies

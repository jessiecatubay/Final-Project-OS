"use client";

import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      name: "My Portfolio",
      description: "My Operating System (OS) Final Project.",
      image: "/portfolio.png",
      link: "https://jessiecatubay.vercel.app",
    },
    {
      name: "E-Commerce",
      description:
        "A simple E-Commerce website we built for our midterm project using React.",
      image: "/ecommerce.png",
      link: "https://final-apps-dev-midterm.vercel.app/",
    },
    {
      name: "CareSync",
      description:
        "A remote care-button system for elderly communication. Built together with Jameboy Escartin.",
      image: "/caresync.jpg",
      link: "https://www.youtube.com/watch?v=i0rPkd9anr8&feature=youtu.be",
    },
  ];

  return (
    <section className="w-full max-w-5xl mx-auto space-y-10 animate-fade-up">
      {/* TITLE */}
      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight">
          My{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Projects
          </span>
        </h1>
        <p className="text-gray-600 text-lg">
          A collection of my recent works and development practice.
        </p>
      </div>

      {/* PROJECT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition group animate-zoom-in flex flex-col"
          >
            {/* IMAGE */}
            <div className="relative w-full h-48 overflow-hidden">
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            {/* CONTENT */}
            <div className="p-5 flex flex-col h-full">
              <h2 className="text-xl font-bold text-gray-900">
                {project.name}
              </h2>
              <p className="text-gray-600 text-sm flex-grow">
                {project.description}
              </p>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition mt-auto"
              >
                See More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

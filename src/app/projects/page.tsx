"use client";

import Nav from "@/components/Nav";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    name: "Velucid",
    href: "https://velucid.dev",
    desc: "Trading tooling & infrastructure"
  },
  {
    name: "Saturn Client",
    href: "https://saturnclient.org",
    desc: "A minecraft client full of customizability and free cosmetics"
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Nav active="/projects" />

      <div className="px-4 flex justify-center">
        <main className="mt-20 h-full w-3xl">
          <h1 className="text-2xl font-bold">Projects</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr mt-10 gap-4">
            {projects.map((project) => (
              <a key={project.name} href={project.href} target="_blank">
                <div className="p-4 border border-white/15 rounded-md hover:border-white/40 transform-border duration-300 h-full">
                  <div className="w-full justify-between flex">
                    <h1 className="text-xl">{project.name}</h1>
                    {project.href && <ArrowUpRight />}
                  </div>
                  <p className="mt-2">{project.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

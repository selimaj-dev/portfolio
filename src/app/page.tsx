"use client";

import Image from "next/image";
import Snowfall from "react-snowfall";
import Intro from "@/components/Intro";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Intro />
      <Snowfall />
      <Nav active="/" />

      <div className="px-4 flex justify-center">
        <main className="mt-20 h-full w-2xl backdrop-blur-xs">
          <h1 className="text-2xl font-bold">About</h1>
          <div className="mr-4 sm:mr-8 md:mr-0 float-right relative w-max">
            <Image
              src="/hat.png"
              alt="hat"
              width={869}
              height={720}
              className="absolute scale-y-90 -scale-x-90 -top-10 -right-9 sm:-right-19 sm:-top-20 rotate-20"
            />
            <Image
              src="/pfp.jpg"
              alt="PFP"
              width={1200}
              height={877}
              className="object-cover rounded-full size-24 sm:size-48"
            />
          </div>

          <p className="py-3">
            I'm a software engineer and founder of{" "}
            <b className="font-bold">Velucid</b> (Trading tooling) and{" "}
            <b className="font-bold">Saturn Client</b> (Minecraft Mod). Aged 17
            years old, i was born and raised, and still live in Albania.
          </p>
          <p className="py-3">
            I've learned to use Linux and Programming in my early 10s. First
            using C#, then Python and JavaScript writing TUI apps and web pages,
            with Go i wrote UI libraries, and then Rust.
          </p>
          <p className="py-3">
            I've led & founded ORUS - A open-source opsec organization, since i
            was 13 years old. I've also founded other groups related to gaming
            when i was younger than 13.
          </p>
          <p className="py-3">
            I've also created various open-source libraries like osui and
            access-cell (rust), and tailwind-motlib (npm).
          </p>
          <p className="py-3">
            My philosphy is based around passion and obsession. i treat
            engineering as a form of art, valuing ownership and deep
            understanding of what i build. AI agents are very inefficient for me
            as they act like blockers rather than helpers, i like to perfect the
            architecture & code in a way that AI can't.
          </p>
          <p className="py-3">
            My current setup is a maxed out M6 MacBook Pro with 32gb of ram. A
            desktop with a ryzen 5 3600, rtx 2060 and 16GB of ram. And a base M1
            MacBook Air.
          </p>
        </main>
      </div>
    </div>
  );
}

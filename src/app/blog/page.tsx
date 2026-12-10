"use client";

import Nav from "@/components/Nav";
import Image from "next/image";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Nav active="/blog" />

      <div className="flex justify-center">
        <main className="mt-20 h-full w-2xl">
          <h1 className="text-2xl font-bold">Blog</h1>

          I don't have any blog ideas yet..
        </main>
      </div>
    </div>
  );
}

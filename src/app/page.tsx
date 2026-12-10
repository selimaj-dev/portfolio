import Image from "next/image";

export default function Home() {
  return (
    <div className="px-4 h-screen flex justify-center">
      <main className="h-full w-4xl">
        <Image src="/pfp.jpg" alt="PFP" width={1200} height={877} className="object-cover rounded-full w-48 h-48" />
      </main>
    </div>
  );
}

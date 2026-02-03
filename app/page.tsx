import LoveLetter from "@/components/LoveLetter";
import Particles from "@/components/Particles";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 bg-gradient-to-b from-bluePastel to-pinkSoft">
      
      <Particles />

      <section className="relative z-10 max-w-3xl w-full text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-semibold mb-6">
          💌 Uma cartinha pra você
        </h1>
        <p className="text-gray-600">
          Role devagar… cada palavra é sincera
        </p>
      </section>

      <section className="relative z-10 max-w-3xl w-full">
        <LoveLetter />
      </section>
    </main>
  );
}

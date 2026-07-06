import { Footer } from "@/components/Footer/Footer";
import { Generator } from "@/components/Generator/Generator";
import { Header } from "@/components/Header/Header";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <div className="grain" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-5 sm:px-8 lg:px-12">
        <Header />
        <Generator />
        <Footer />
      </div>
    </main>
  );
}

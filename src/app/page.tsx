import { Hero } from '@/components/layout/Hero';
import { Catalogue } from '@/components/layout/Catalogue';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-white/30">
      <Hero />
      <Catalogue />
    </main>
  );
}

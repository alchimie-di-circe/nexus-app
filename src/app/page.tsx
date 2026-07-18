import { HeroSection }   from '@/features/hero/components/hero-section';
import { FeaturesSection } from '@/features/features/components/features-section';
import { AiSection }     from '@/features/ai/components/ai-section';
import { CtaSection }    from '@/features/cta/components/cta-section';
import type { Metadata }  from 'next';

export const metadata: Metadata = {
  title: 'Inicio',
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <AiSection />
      <CtaSection />
    </main>
  );
}

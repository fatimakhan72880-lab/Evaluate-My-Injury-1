import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { HomePrimarySections } from '../components/sections/HomePrimarySections';
import { HomeSecondarySections } from '../components/sections/HomeSecondarySections';
import { HomeClosingSections } from '../components/sections/HomeClosingSections';

interface PageProps {
  onOpenReview: (initialRole?: string) => void;
}

export function HomePage({ onOpenReview }: PageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScrollReveal(pageRef, { routeKey: 'home' });

  return (
    <div ref={pageRef}>
      <HomePrimarySections onOpenReview={onOpenReview} />
      <HomeSecondarySections onOpenReview={onOpenReview} />
      <HomeClosingSections onOpenReview={onOpenReview} />
    </div>
  );
}

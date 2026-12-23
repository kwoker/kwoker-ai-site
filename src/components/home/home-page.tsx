import type { AppLocale } from '@/lib/locale';
import { Architecture } from './architecture';
import { Closing } from './closing';
import { Explore } from './explore';
import { Faq } from './faq';
import { Hero } from './hero';
import { Journal } from './journal';
import { Lab } from './lab';
import { Services } from './services';
import { Stack } from './stack';

export function HomePage({ locale }: { locale: AppLocale }) {
  return (
    <main id="main-content">
      <Hero locale={locale} />
      <Services locale={locale} />
      <Lab locale={locale} />
      <Stack locale={locale} />
      <Architecture locale={locale} />
      <Journal locale={locale} />
      <Explore locale={locale} />
      <Faq locale={locale} />
      <Closing locale={locale} />
    </main>
  );
}

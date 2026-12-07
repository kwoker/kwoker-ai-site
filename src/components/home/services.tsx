import { IconExternalLink } from '@tabler/icons-react';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/ui/section';
import { Tag } from '@/components/ui/tag';
import { type Service, services } from '@/content/services';
import { type AppLocale, message } from '@/lib/locale';

const cardColors = ['bg-cyan', 'bg-lavender', 'bg-green', 'bg-paper'] as const;

function platformLabel(platform: Service['platform'], locale: AppLocale) {
  const key = {
    miniprogram: 'services_platform_miniprogram',
    minigame: 'services_platform_minigame',
    website: 'services_platform_website',
    dual: 'services_platform_dual',
    account: 'services_platform_account',
  }[platform];
  return message(key as 'services_platform_miniprogram', locale);
}

function WeChatHint({
  service,
  locale,
}: {
  service: Service;
  locale: AppLocale;
}) {
  const needsHint =
    service.platform === 'miniprogram' ||
    service.platform === 'minigame' ||
    service.platform === 'account' ||
    service.platform === 'dual';
  if (!needsHint) {
    return null;
  }
  const isAccount = service.platform === 'account';
  const label = message(
    isAccount ? 'services_wechat_account' : 'services_wechat_mini',
    locale
  );
  return (
    <p className="mt-2 text-sm font-bold text-ink/60">
      {locale === 'zh'
        ? `${label}「${service.name}」`
        : `${label}: ${service.name}`}
    </p>
  );
}

function ServiceCard({
  service,
  locale,
  index,
}: {
  service: Service;
  locale: AppLocale;
  index: number;
}) {
  const desc = locale === 'zh' ? service.descZh : service.descEn;
  return (
    <article
      className={`flex flex-col rounded-[12px] border-2 border-ink p-5 text-ink shadow-brutal-xs ${cardColors[index % cardColors.length]}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Tag>{platformLabel(service.platform, locale)}</Tag>
      </div>
      <h3 className="mt-3 text-2xl font-black">{service.name}</h3>
      <p className="mt-2 max-w-[52ch] leading-6 text-ink/75">{desc}</p>
      {service.url && (
        <a
          href={service.url}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-1 self-start rounded-md font-black text-ink no-underline underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
        >
          {message('services_visit', locale)}
          <IconExternalLink aria-hidden="true" className="size-4" />
        </a>
      )}
      <WeChatHint service={service} locale={locale} />
    </article>
  );
}

export function Services({ locale }: { locale: AppLocale }) {
  return (
    <Section id="services" className="bg-background text-foreground">
      <Container>
        <div className="max-w-3xl">
          <h2 className="text-balance text-4xl font-black leading-[1.1] tracking-[-0.03em] sm:text-5xl">
            {message('services_title', locale)}
          </h2>
          <p className="mt-6 max-w-[65ch] text-lg leading-8 text-muted-foreground">
            {message('services_description', locale)}
          </p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              locale={locale}
              index={index}
            />
          ))}
        </div>
        <p className="mt-8 text-sm font-bold text-muted-foreground">
          {message('services_note', locale)}
        </p>
      </Container>
    </Section>
  );
}

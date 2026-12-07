import {
  Newsletter,
  Section,
} from '@/components';
import type { Locale } from '@/i18n/utils';
import { ui } from '@/i18n/ui';

type ISubscribeFormProps = {
  locale?: Locale;
};

const SubscribeForm = ({ locale = 'en' }: ISubscribeFormProps) => {
  const t = ui[locale].newsletter;
  return (
    <Section id="newsletter">
      <Newsletter
        title={t.title}
        description={t.description}
        emailLabel={t.emailLabel}
        subscribeLabel={t.subscribe}
      />
    </Section>
  );
};

export { SubscribeForm };

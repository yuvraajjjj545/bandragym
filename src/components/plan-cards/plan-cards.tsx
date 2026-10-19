import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Reveal } from '@/lib/animations/reveal';
import { cn } from '@/lib/utils';

export interface Plan {
  id: string;
  name: ReactNode;
  tagline?: ReactNode;
  price: ReactNode;
  prefix?: ReactNode;
  cadence?: ReactNode;
  features: ReactNode[];
  cta: { label: ReactNode; href: string };
  badge?: ReactNode;
  featured?: boolean;
}

export interface PlanCardsProps {
  title?: ReactNode;
  intro?: ReactNode;
  plans: Plan[];
  note?: ReactNode;
  className?: string;
}

function CallToAction( { label, href, featured }: { label: ReactNode; href: string; featured: boolean } ) {
  const link = href.startsWith( '/' )
    ? <Link to={ href }>{ label }</Link>
    : <a href={ href }>{ label }</a>;
  return (
    <Button asChild variant={ featured ? 'secondary' : 'outline' } className="mt-8 w-full">
      { link }
    </Button>
  );
}

function Card( { plan, index }: { plan: Plan; index: number } ) {
  const featured = !!plan.featured;
  return (
    <Reveal as="li" order={ index } variant="rise" className="flex">
      <div className={ cn(
        'flex h-full w-full flex-col rounded-[var(--radius)] border p-8 lg:p-10',
        featured
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-card-foreground'
      ) }>
        <p className="m-0 min-h-[1.5em] text-meta">{ plan.badge ?? '\u00A0' }</p>
        <h3 className="m-0 mt-4 text-h4">{ plan.name }</h3>
        { plan.tagline && <p className="m-0 mt-3 text-small opacity-70">{ plan.tagline }</p> }
        <p className="m-0 mt-6 text-h3">
          { plan.prefix && <span className="mb-1 block text-small opacity-70">{ plan.prefix }</span> }
          <span className="flex flex-wrap items-baseline gap-x-3">
            <span>{ plan.price }</span>
            { plan.cadence && <span className="text-small opacity-70">{ plan.cadence }</span> }
          </span>
        </p>
        <CallToAction label={ plan.cta.label } href={ plan.cta.href } featured={ featured } />
        <hr className="m-0 mt-8 h-px border-0 bg-current opacity-20" />
        <ul className="m-0 mt-8 flex list-none flex-col gap-4 p-0">
          { plan.features.map( ( feature, i ) => (
            <li key={ i } className="flex items-start gap-3 text-small">
              <Check className="mt-[0.35em] size-4 shrink-0" aria-hidden="true" />
              <span>{ feature }</span>
            </li>
          ) ) }
        </ul>
      </div>
    </Reveal>
  );
}

export function PlanCards( { title, intro, plans, note, className = '' }: PlanCardsProps ) {
  return (
    <section data-header="solid" className={ cn( 'bg-background px-[var(--grid-margin)] pb-[120px] pt-10 text-foreground lg:pt-[3.75rem]', className ) }>
      { title && <Reveal as="h2" variant="rise" className="m-0 mb-6 text-h2">{ title }</Reveal> }
      { intro && <Reveal as="p" order={ 1 } variant="rise" className="m-0 mb-14 max-w-[46ch] text-large">{ intro }</Reveal> }
      <ul className="m-0 grid list-none grid-cols-1 gap-[var(--grid-gutter)] p-0 lg:grid-cols-2 xl:grid-cols-4">
        { plans.map( ( plan, i ) => <Card key={ plan.id } plan={ plan } index={ i } /> ) }
      </ul>
      { note && <p className="m-0 mt-10">{ note }</p> }
    </section>
  );
}

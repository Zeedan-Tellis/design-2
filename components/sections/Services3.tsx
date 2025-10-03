import Image from 'next/image';
import Link from 'next/link';

export type ServiceItem = {
  title: string;
  description: string;
  image: string;        // path to image
  href?: string;        // link for CTA
  ctaLabel?: string;    // defaults to "Read More"
  alt?: string;         // optional alt text
};

type ServicesGridProps = {
  id?: string;
  items: ServiceItem[];          // 👈 pass all services here
  className?: string;
};

export default function ServicesGrid({
  id = 'services-3',
  items,
  className = '',
}: ServicesGridProps) {
  return (
    <section id={id} className={`mx-36 py-16 md:py-20 ${className}`}>
      <div className="container mx-auto px-4">
        {/* CARDS ONLY (no heading) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {items.map((it, idx) => (
            <div
              key={`${it.title}-${idx}`}
              className="bg-white rounded-md shadow-sm ring-1 ring-slate-100 hover:shadow-md transition-shadow h-full"
            >
              <div className="py-6 flex flex-col items-center text-center h-full">
                {/* Circular image */}
                <div className="relative w-32 h-32 rounded-full bg-neutral-300 overflow-hidden mb-6">
                  <Image
                    src={it.image}
                    alt={it.alt ?? it.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                    priority={idx < 3}
                  />
                </div>

                {/* Title */}
                <h5 className="text-xl md:text-2xl font-semibold text-slate-600 mb-3">
                  {it.href ? (
                    <Link href={it.href} className="hover:text-slate-700">
                      {it.title}
                    </Link>
                  ) : (
                    it.title
                  )}
                </h5>

                {/* Description */}
                <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-[28ch]">
                  {it.description}
                </p>

                {/* CTA */}
                <div className="mt-auto">
                  <Link
                    href={it.href ?? '#'}
                    className="inline-flex items-center justify-center px-4 py-2 text-sm rounded border border-[#EFA494] text-[#EFA494] hover:bg-[#EFA494] hover:text-white transition-colors"
                    aria-label={`Read more about ${it.title}`}
                  >
                    {it.ctaLabel ?? 'Read More'}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from 'next/image';
import Link from 'next/link';

type MasonryItem = {
  title: string;
  subtitle: string;
  image: string;
  href?: string;
  ctaLabel?: string;
  alt?: string;
};

type Services16Props = {
  id?: string;
  items?: MasonryItem[];
  className?: string;
};

const DEFAULT_ITEMS: MasonryItem[] = [
  {
    title: 'Hot Stones Therapy',
    subtitle: 'SPA & Massage Therapy',
    image: '/images/serv-20.jpg',
    href: '/service-details',
    ctaLabel: 'Find Out More',
  },
  {
    title: 'Relaxing Massage',
    subtitle: 'SPA & Wellness',
    image: '/images/serv-13.jpg',
  },
  {
    title: 'Herbal Care',
    subtitle: 'SPA & Aromatherapy',
    image: '/images/serv-16.jpg',
  },
  {
    title: 'Supreme Skincare',
    subtitle: 'Aroma & Skin Care',
    image: '/images/serv-21.jpg',
    href: '/service-details',
    ctaLabel: 'Find Out More',
  },
];

export default function Services16({
  id = 'services-16',
  items = DEFAULT_ITEMS,
  className = '',
}: Services16Props) {
  return (
    <section id={id} className={` pb-20 services-section ${className}`}>
      <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <div key={`${item.title}-${i}`} className="sbox-16">
              <div className="hover-overlay relative rounded-xl overflow-hidden"> 
                {/* Image */}
                <Image
                  src={item.image}
                  alt={item.alt ?? item.title}
                  width={400}
                  height={300}
                  className="w-full h-auto object-cover"
                  priority={i < 2}
                />
                <div className="sbox-16-overlay absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Image Description */}
                <div className="sbox-16-img-meta absolute inset-0 flex items-center justify-center">
                  <div className="sbox-16-txt text-center text-white px-4">
                    <h5 className="text-xl font-semibold mb-2">{item.title}</h5>
                    <p className="text-base mb-4">{item.subtitle}</p>
                    {item.href && (
                      <Link 
                        href={item.href} 
                        className="bg-[#EFA494] hover:bg-[#e79084] text-white px-4 py-2 rounded-md transition-colors inline-block"
                      >
                        {item.ctaLabel ?? 'Find Out More'}
                      </Link>
                    )}
                  </div>
                </div> 
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

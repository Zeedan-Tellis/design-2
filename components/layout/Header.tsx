'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavigationItem {
  title: string;
  href: string;
  simple?: boolean;
  submenu?: Array<{ title: string; href: string }>;
  megaMenu?: Array<{
    title: string;
    items: Array<{ title: string; href: string }>;
  }>;
}

// --- NAVIGATION ITEMS ---
const homeNavigationItems = [
  {
    title: 'Our Spa',
    href: '#',
    submenu: [
      { title: 'Why Spa Magic', href: '#intro' },
      { title: 'Best Solution', href: '#stylish' },
      { title: 'Treatments', href: '#treatments' },
      { title: 'Our Gallery', href: '#gallery' },
      { title: 'Our Best Deals', href: '#best-deals' },
      { title: 'Testimonials', href: '#testimonials' },
      { title: 'Experience', href: '#experience' },
    ]
  },
  {
    title: 'Pages',
    href: '#',
    submenu: [
      { title: 'About Us', href: '/about' },
      { title: 'Our Services', href: '/services' },
      { title: 'Service Details', href: '/services/details' },
      { title: 'Our Gallery', href: '/gallery' },
      { title: 'Our Experts', href: '/team' },
      { title: 'Gift Cards', href: '/gift-cards' },
      { title: 'Pricing Plans', href: '/pricing' },
      { title: 'Booking Form', href: '/booking' },
      { title: 'FAQs', href: '/faqs' },
      { title: 'Terms & Privacy', href: '/terms' },
      { title: 'Contacts', href: '/contact' },
    ]
  },
  {
    title: 'Services',
    href: '#',
    megaMenu: [
      {
        title: 'Massages',
        items: [
          { title: 'Hot Stone Massage', href: '/services/hot-stone-massage' },
          { title: 'Traditional Thai Massage', href: '/services/thai-massage' },
          { title: 'Aromatherapy Massage', href: '/services/aromatherapy-massage' },
          { title: 'Deep Tissue Massage', href: '/services/deep-tissue-massage' }
        ]
      },
      {
        title: 'Therapies',
        items: [
          { title: 'Physiotherapy', href: '/services/physiotherapy' },
          { title: 'Skin & Beauty Care', href: '/services/beauty-care' },
          { title: 'Executive Reflexology', href: '/services/reflexology' },
          { title: 'Aroma & Jet Hydro Therapy', href: '/services/hydro-therapy' }
        ]
      },
      {
        title: 'Treatments',
        items: [
          { title: 'Spa Ritual Body Scrub', href: '/services/body-scrub' },
          { title: 'Deluxe Korean Scrub', href: '/services/korean-scrub' },
          { title: 'Soothing Skin Body Wrap', href: '/services/body-wrap' },
          { title: 'Teatox Mud Body Treatment', href: '/services/mud-treatment' }
        ]
      }
    ]
  },
  { title: 'Gift Cards', href: '/gift-cards' },
  {
    title: 'Blog',
    href: '#',
    submenu: [
      { title: 'Blog Sidebar', href: '/blog/sidebar' },
      { title: 'Blog Classic', href: '/blog/classic' },
      { title: 'Blog Masonry', href: '/blog/masonry' },
      { title: 'Single Post', href: '/blog/post' },
    ]
  },
  { title: 'Contacts', href: '/contact' }
];

const innerPageNavigationItems = [
  {
    title: 'Home',
    href: '/',
  },
  {
    title: 'Pages',
    href: '#',
    submenu: [
      { title: 'About Us', href: '/about' },
      { title: 'Our Services', href: '/services' },
      { title: 'Service Details', href: '/services/details' },
      { title: 'Our Gallery', href: '/gallery' },
      { title: 'Our Experts', href: '/team' },
      { title: 'Gift Cards', href: '/gift-cards' },
      { title: 'Pricing Plans', href: '/pricing' },
      { title: 'Booking Form', href: '/booking' },
      { title: 'FAQs', href: '/faqs' },
      { title: 'Terms & Privacy', href: '/terms' },
      { title: 'Contacts', href: '/contact' },
    ]
  },
  {
    title: 'Services',
    href: '#',
    megaMenu: [
      {
        title: 'Massages',
        items: [
          { title: 'Hot Stone Massage', href: '/services/hot-stone-massage' },
          { title: 'Traditional Thai Massage', href: '/services/thai-massage' },
          { title: 'Aromatherapy Massage', href: '/services/aromatherapy-massage' },
          { title: 'Deep Tissue Massage', href: '/services/deep-tissue-massage' }
        ]
      },
      {
        title: 'Therapies',
        items: [
          { title: 'Physiotherapy', href: '/services/physiotherapy' },
          { title: 'Skin & Beauty Care', href: '/services/beauty-care' },
          { title: 'Executive Reflexology', href: '/services/reflexology' },
          { title: 'Aroma & Jet Hydro Therapy', href: '/services/hydro-therapy' }
        ]
      },
      {
        title: 'Treatments',
        items: [
          { title: 'Spa Ritual Body Scrub', href: '/services/body-scrub' },
          { title: 'Deluxe Korean Scrub', href: '/services/korean-scrub' },
          { title: 'Soothing Skin Body Wrap', href: '/services/body-wrap' },
          { title: 'Teatox Mud Body Treatment', href: '/services/mud-treatment' }
        ]
      }
    ]
  },
  { title: 'Gift Cards', href: '/gift-cards' },
  {
    title: 'Blog',
    href: '#',
    submenu: [
      { title: 'Blog Sidebar', href: '/blog/sidebar' },
      { title: 'Blog Classic', href: '/blog/classic' },
      { title: 'Blog Masonry', href: '/blog/masonry' },
      { title: 'Single Post', href: '/blog/post' },
    ]
  },
  { title: 'Contacts', href: '/contact' }
];

interface HeaderProps {
  variant?: 'light' | 'dark';
  showPhone?: boolean;
  showButton?: boolean;
  isInnerPage?: boolean;
}

export default function Header({

  variant = 'light',
  showPhone = true,
  showButton = false,
  isInnerPage = false
}: HeaderProps) {

  const pathname = usePathname();
   // Determine if we're on the home page
  const isHomePage = pathname === '/' || pathname === '/index' || pathname === '';

  // Get the appropriate navigation items based on current page
  const navItems = isHomePage ? homeNavigationItems : innerPageNavigationItems;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Removed unused navigationItems variable that was causing conflict with navItems

  // Handle scroll for header background
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);

      // Add/remove scroll class to the main menu element for styling
      const menuElement = document.querySelector('.wsmainfull');
      if (menuElement) {
        if (scrollPosition > 50) {
          menuElement.classList.add('scroll');
        } else {
          menuElement.classList.remove('scroll');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check in case page is already scrolled
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Toggle body class for mobile menu
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('wsactive');
    } else {
      document.body.classList.remove('wsactive');
    }
  }, [isMobileMenuOpen]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.wsmenu') && !target.closest('#wsnavtoggle')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Handle mobile menu dropdown clicks
  useEffect(() => {
    const handleMobileMenuClick = (event: Event) => {
      const target = event.target as HTMLElement;

      // Handle overlap background click
      if (target.classList.contains('overlapblackbg')) {
        setIsMobileMenuOpen(false);
        return;
      }

      // Handle dropdown clicks
      const wsmenuClick = target.closest('.wsmenu-click');
      if (wsmenuClick) {
        event.preventDefault();
        wsmenuClick.classList.toggle('ws-activearrow');

        // Close other dropdowns
        const parent = wsmenuClick.parentElement;
        if (parent) {
          const siblings = parent.parentElement?.children;
          if (siblings) {
            Array.from(siblings).forEach(sibling => {
              if (sibling !== parent) {
                const otherClick = sibling.querySelector('.wsmenu-click');
                const otherSubmenu = sibling.querySelector('.sub-menu, .wsmegamenu');
                if (otherClick) {
                  otherClick.classList.remove('ws-activearrow');
                }
                if (otherSubmenu) {
                  (otherSubmenu as HTMLElement).style.display = 'none';
                }
              }
            });
          }
        }

        // Toggle current dropdown
        const submenu = wsmenuClick.nextElementSibling as HTMLElement;
        if (submenu) {
          if (submenu.style.display === 'block') {
            submenu.style.display = 'none';
          } else {
            submenu.style.display = 'block';
          }
        }
      }
    };

    document.addEventListener('click', handleMobileMenuClick);
    return () => document.removeEventListener('click', handleMobileMenuClick);
  }, []);

  // Handle window resize for mobile menu
  useEffect(() => {
    const handleResize = () => {
      const wsmenu = document.querySelector('.wsmenu');
      const wsmenucontainer = document.querySelector('.wsmenucontainer');

      if (window.outerWidth < 992) {
        if (wsmenu) {
          (wsmenu as HTMLElement).style.height = window.innerHeight + "px";
        }
        if (wsmenucontainer) {
          (wsmenucontainer as HTMLElement).style.minWidth = window.innerWidth + "px";
        }
      } else {
        if (wsmenu) {
          (wsmenu as HTMLElement).removeAttribute("style");
        }
        if (wsmenucontainer) {
          (wsmenucontainer as HTMLElement).removeAttribute("style");
        }
        document.body.classList.remove("wsactive");

        // Reset all dropdowns
        const dropdowns = document.querySelectorAll('.sub-menu, .wsmegamenu');
        const clickArrows = document.querySelectorAll('.wsmenu-click');
        dropdowns.forEach(dropdown => {
          (dropdown as HTMLElement).removeAttribute("style");
        });
        clickArrows.forEach(arrow => {
          arrow.classList.remove("ws-activearrow");
        });
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Ensure proper scroll behavior when mobile menu opens
  useEffect(() => {
  if (isMobileMenuOpen) {
    // Set overflow-y: scroll on the wsmenu element when active
    const wsmenu = document.querySelector('.wsmenu');
    if (wsmenu instanceof HTMLElement) {
      wsmenu.style.overflowY = 'scroll';
      wsmenu.style.setProperty('-webkit-overflow-scrolling', 'touch');
    }
  }
}, [isMobileMenuOpen]);


  const headerClass = variant === 'light'
    ? 'header tra-menu navbar-light'
    : 'header white-menu navbar-dark';

  const logoHref = '/';

  const renderNavigationItem = (item: NavigationItem, index: number) => {
    // Simple link
    
    if (item.simple) {
      return (
        <li key={index} className="nl-simple" aria-haspopup="true">
          <Link href={item.href}>{item.title}</Link>
        </li>
      );
    }

    // Dropdown menu
    if (item.submenu) {
      return (
        <li key={index} aria-haspopup="true">
          <a href="#">{item.title} <span className="wsarrow"></span></a>
          <span className="wsmenu-click"><i className="wsmenu-arrow"></i></span>
          <ul className="sub-menu">
            {item.submenu.map((subItem: { title: string; href: string }, subIndex: number) => (
              <li key={subIndex} aria-haspopup="true">
                <Link href={subItem.href}>{subItem.title}</Link>
              </li>
            ))}
          </ul>
        </li>
      );
    }

    // Mega menu
    if (item.megaMenu) {
      return (
        <li key={index} aria-haspopup="true">
          <a href="#">{item.title} <span className="wsarrow"></span></a>
          <span className="wsmenu-click"><i className="wsmenu-arrow"></i></span>
          <div className="wsmegamenu w-70 clearfix">
            <div className="container">
              <div className="row">
                {item.megaMenu.map((megaGroup: { title: string; items: Array<{ title: string; href: string }> }, groupIndex: number) => (
                  <ul key={groupIndex} className="col-md-12 col-lg-4 link-list">
                    <li className="title txt-color-01"><p>{megaGroup.title}</p></li>
                    {megaGroup.items.map((megaItem: { title: string; href: string }, megaIndex: number) => (
                      <li
                        key={megaIndex}
                        className={megaIndex === 0 ? 'fst-li' : ''}
                      >
                        <a href={megaItem.href}>{megaItem.title}</a>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </li>
      );
    }

    // Regular link (fallback)
    return (
      <li key={index} aria-haspopup="true">
        <Link href={item.href}>{item.title}</Link>
      </li>
    );
  };

  return (
    <header id="header" className={headerClass}>
      <div className="header-wrapper">
        <div className="wsmenucontainer">

        {/* MOBILE HEADER */}
        <div className="wsmobileheader clearfix">
          <span className="smllogo">
            <img src="/images/logo-01.png" width="170" height="50" alt="mobile-logo" />
          </span>
          <a
            id="wsnavtoggle"
            className={`wsanimated-arrow ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            <span></span>
          </a>
        </div>

        {/* NAVIGATION MENU */}
        <div className={`wsmainfull menu clearfix ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <div className="wsmainwp clearfix">
            <div className="overlapblackbg"></div>

            {/* LOGO IMAGE */}
            <div className="desktoplogo">
              <Link href={logoHref} className="logo-black">
                <img className='desktoplogo-x' src="/images/logo-01.png" width="170" height="50" alt="header-logo" />
              </Link>
            </div>
            <div className="desktoplogo">
              <Link href={logoHref} className="logo-white">
                <img className='desktoplogo-x' src="/images/logo-white.png" width="170" height="50" alt="header-logo" />
              </Link>
            </div>

            {/* MAIN MENU */}
            <nav className="wsmenu clearfix">
              <ul className="wsmenu-list">
                {navItems.map((item: NavigationItem, index: number) => renderNavigationItem(item, index))}

                {/* Conditional elements */}
                {showPhone && (
                  <li className="nl-simple header-phone" aria-haspopup="true">
                    <a href="tel:123456789">
                      <span className="bg-color-09 white-color">
                        <i className="fas fa-phone"></i>
                      </span>
                      +12 9 8765 4321
                    </a>
                  </li>
                )}

                {showButton && (
                  <li className="nl-simple" aria-haspopup="true">
                    <Link href="/booking" className="btn btn-md btn-color-02 tra-01-hover last-link">
                      Book Now
                    </Link>
                  </li>
                )}

              </ul>
            </nav>

          </div>
        </div>
        </div>
      </div>
    </header>
  );
}
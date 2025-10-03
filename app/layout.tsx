import type { Metadata } from "next";
import "./styles/globals.css";
import './styles/animate.css';
import './styles/bootstrap.min.css';
import './styles/flaticon.css';
import './styles/flexslider.css';
import './styles/magnific-popup.css';
import './styles/menu.css';
import './styles/owl.carousel.min.css';
import './styles/owl.theme.default.min.css';
//import './styles/gold-theme.css';
import './styles/tweenmax.css';
import './styles/jquery.datetimepicker.min.css';
import './styles/pink-theme.css';
//import './styles/rose-theme.css';
//import './styles/silk-theme.css';
import './styles/dropdown-effects/fade-down.css'
// import './styles/dropdown-effects/fade-up.css'
// import './styles/dropdown-effects/fade-right.css'
// import './styles/dropdown-effects/fade-left.css'
// import './styles/dropdown-effects/rotate-x.css'
// import './styles/dropdown-effects/rotate-y.css'
import '@fortawesome/fontawesome-free/css/all.css'
import './styles/responsive.css';

import Header from "@/components/layout/Header";
import BackToTop from "@/components/ui/BackToTop";



export const metadata: Metadata = {
  title: "Spa Magic - Premium Spa & Beauty Salon",
  description: "Experience ultimate relaxation and beauty treatments at Spa Magic. Professional spa services, massages, facials, and wellness treatments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
          <Header />
          {children}
          <BackToTop />
        
      </body>
    </html>
  );
}

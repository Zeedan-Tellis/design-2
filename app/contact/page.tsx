import Layout from "@/components/layout/Layout";
import AboutHero from "@/components/sections/AboutHero";
import Banner5 from "@/components/sections/Banner5";
import ContactDetails from "@/components/sections/ContactDetails";
import ContactForm from "@/components/sections/ContactForm";
import ContactMap from "@/components/sections/ContactMap";
import ContactSection from "@/components/sections/ContactSection";
import HeadingSection from "@/components/sections/HeadingSection";
import PromoBanner from "@/components/sections/PromoBanner";

export default function ContactPage() {
  return (
    <Layout>
      <div className="flex flex-col">
        <div>
          <AboutHero
            title="Contact Us"
            description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
            breadcrumb="Contact Us"
          />
        </div>
        {/* contact section 2 */}
        <Banner5 />
      </div>
    </Layout>
  );
}

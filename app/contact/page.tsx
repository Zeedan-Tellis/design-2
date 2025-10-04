import Layout from "@/components/layout/Layout";
import AboutHero from "@/components/sections/AboutHero";
import Banner5 from "@/components/sections/Banner5";

import ContactForm from "@/components/sections/ContactForm";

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
        <ContactForm  watermark="Contact Us"
                      title="Have Any Questions?"
                      description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor" />
        <Banner5 />
      </div>
    </Layout>
  );
}

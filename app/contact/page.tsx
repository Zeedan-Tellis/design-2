import Layout from "@/components/layout/Layout";
import AboutHero from "@/components/sections/AboutHero";
import Banner5 from "@/components/sections/Banner5";
import ContactDetails from "@/components/sections/ContactDetails";
import ContactForm from "@/components/sections/ContactForm";
import ContactMap from "@/components/sections/ContactMap";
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
        <div className="mt-25">
          <HeadingSection
            watermark="Contact Us"
            title="Have Any Questions?"
            description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
          />
        </div >
        <div className="mt-10">
        <ContactMap  width={1100} height={400} />
        </div>
        <div>
          <div className="flex flex-row justify-center  px-15  items-start py-20 ml-40 mr-32 gap-2">
            <ContactForm />
            <div className="flex flex-col gap-2 ml-15 pl-15 items-start justify-center">
              <div className="flex flex-col gap-2 items-start justify-center w-2/3 ">
                <h1 className="text-2xl text-gray-500 font-semibold">Contact Us</h1>
                <p className="text-gray-600">Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus</p>
              </div>
              <div className=" flex flex-col items-center justify-center">
                <ContactDetails />
              </div>
            </div>
          </div>
        </div>
        <Banner5 />
      </div>
    </Layout>
  );
}

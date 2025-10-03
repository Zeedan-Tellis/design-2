import Layout from '@/components/layout/Layout'
import AboutHero from '@/components/sections/AboutHero'
import BookingForm from '@/components/sections/BookingForm'
import PromoBanner from '@/components/sections/PromoBanner'

export default function BookingPage() {
  return (
    <Layout>
      <AboutHero 
        title="Online Booking"
        description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
        breadcrumb="Online Booking"
      />
      <BookingForm />
      <PromoBanner />
    </Layout>
  )
}
import Navbar from '@/components/Navbar'
import Hero3D from '@/components/Hero3D'
import ProductFeatures from '@/components/ProductFeatures'
import AnyTank from '@/components/AnyTank'
import HowItWorks from '@/components/HowItWorks'
import ServiceLayer from '@/components/ServiceLayer'
import ClosedLoop from '@/components/ClosedLoop'
import WaterWise from '@/components/WaterWise'
import Traction from '@/components/Traction'
import Team from '@/components/Team'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'
import WaterRippleDivider from '@/components/WaterRippleDivider'

export default function Home() {
  return (
    <>
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero3D />
        <WaterRippleDivider />
        <ProductFeatures />
        <WaterRippleDivider />
        <AnyTank />
        <WaterRippleDivider />
        <HowItWorks />
        <WaterRippleDivider />
        <ServiceLayer />
        <WaterRippleDivider />
        <ClosedLoop />
        <WaterRippleDivider />
        <WaterWise />
        <WaterRippleDivider />
        <Traction />
        <WaterRippleDivider />
        <Team />
        <WaterRippleDivider />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

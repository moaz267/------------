import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProductsSection from '@/components/ProductsSection';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>ال حناوي | معرض الأثاث الفاخر في دمياط</title>
        <meta
          name="description"
          content="اكتشف أرقى تشكيلة من الأثاث المنزلي الفاخر فيال حناوي . تصاميم عصرية وكلاسيكية، جودة عالية، توصيل مجاني لجميع المناطق."
        />
        <meta
          name="keywords"
          content="أثاث, موبيليا, غرف نوم, غرف معيشة, أثاث فاخر, دمياط, الرياض"
        />
        <meta property="og:title" content="ال حناوي | معرض الأثاث الفاخر" />
        <meta
          property="og:description"
          content="اكتشف أرقى تشكيلة من الأثاث المنزلي الفاخر فيال حناوي ."
        />
        <meta property="og:type" content="website" />
        <html lang="ar" dir="rtl" />
      </Helmet>

      <div className="min-h-screen">
        <Navbar />
        <main>
          <HeroSection />
          <ProductsSection />
          <ServicesSection />
          <AboutSection />
          {/* <TestimonialsSection /> */}
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;

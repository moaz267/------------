import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const scrollToProducts = () => {
    const element = document.querySelector('#products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax Effect */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920)',
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-hero" />

      {/* Floating Elements */}
      <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-accent/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-accent/5 rounded-full blur-3xl animate-float"
        style={{ animationDelay: '2s' }}
      />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            مرحباً بكم في{' '}
            <span className="text-gradient-gold">ال حناوي</span>
          </h1>

          <p
            className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto animate-fade-up"
            style={{ animationDelay: '0.4s' }}
          >
            نقدم لكم أرقى تشكيلة من الأثاث المنزلي الفاخر، بتصاميم عصرية
            وكلاسيكية تناسب جميع الأذواق. اكتشفوا الجودة والأناقة في كل قطعة
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
            style={{ animationDelay: '0.6s' }}
          >
            <Button
              onClick={scrollToProducts}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8 py-6 text-lg rounded-full animate-pulse-glow hover:scale-105 transition-transform"
            >
              استعرض المنتجات
            </Button>
<Button
  onClick={() => {
    const element = document.querySelector('#contact');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  }}
  variant="outline"
  size="lg"
  className="border-2 border-black/50 text-black hover:bg-black/10 font-medium px-8 py-6 text-lg rounded-full transition-all"
>
  تواصل معنا
</Button>

          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-primary-foreground/70" />
      </div>
    </section>
  );
};

export default HeroSection;

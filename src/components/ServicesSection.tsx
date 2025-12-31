import { Truck, Palette, MessageSquare, Wrench } from 'lucide-react';

const services = [
  {
    icon: Truck,
    title: 'توصيل مجاني',
    description: 'نوفر خدمة التوصيل المجاني لجميع المناطق داخل مصر  مع ضمان سلامة المنتجات',
  },
  {
    icon: Palette,
    title: 'تصميم حسب الطلب',
    description: 'فريق متخصص لتصميم أثاث مخصص يناسب ذوقك ومساحتك بدقة عالية',
  },
  {
    icon: MessageSquare,
    title: 'استشارات الديكور',
    description: 'خبراء ديكور لمساعدتك في اختيار الأثاث المناسب وتنسيق المساحات',
  },
  {
    icon: Wrench,
    title: 'صيانة وضمان',
    description: 'ضمان شامل على جميع المنتجات مع خدمة صيانة دورية',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            خدماتنا <span className="text-gradient-gold">المتميزة</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نقدم مجموعة متكاملة من الخدمات لضمان تجربة تسوق استثنائية
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-background rounded-2xl p-8 text-center shadow-card hover:shadow-elegant transition-all duration-500 hover-lift animate-fade-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:shadow-glow transition-all duration-500">
                <service.icon
                  size={36}
                  className="text-accent group-hover:text-accent-foreground transition-colors"
                />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
          
        </div>
                    
      </div>
    </section>
  );
};

export default ServicesSection;

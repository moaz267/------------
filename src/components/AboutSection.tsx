import { Award, Users, Clock, Heart } from 'lucide-react';

const stats = [
  { icon: Clock, value: '15+', label: 'سنة خبرة' },
  { icon: Users, value: '5000+', label: 'عميل سعيد' },
  { icon: Award, value: '100+', label: 'تصميم حصري' },
  { icon: Heart, value: '98%', label: 'رضا العملاء' },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative animate-fade-up">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elegant">
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800"
                alt="معرضال حناوي "
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full -z-10" />
          </div>

          {/* Content Side */}
          <div className="space-y-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                عن معرض <span className="text-gradient-gold">ال حناوي</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                منذ أكثر من 15 عاماً، نسعى في معرض ال حناوي  لتقديم أرقى قطع الأثاث
                المنزلي التي تجمع بين الأناقة والجودة العالية. نؤمن بأن كل منزل
                يستحق أثاثاً يعكس شخصية أصحابه ويوفر لهم الراحة والفخامة.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                نختار بعناية كل قطعة نقدمها، من أجود أنواع الخشب والأقمشة،
                ونعمل مع أمهر الحرفيين لضمان منتجات تدوم لسنوات طويلة.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center p-4 rounded-xl bg-secondary/50 hover:bg-accent/10 transition-colors animate-fade-up"
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <stat.icon
                    size={28}
                    className="mx-auto mb-2 text-accent"
                  />
                  <div className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

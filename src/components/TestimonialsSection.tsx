import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'أحمد محمد',
    role: 'صاحب منزل',
    content:
      'تجربة رائعة معال حناوي ! جودة المنتجات ممتازة والتوصيل كان في الموعد المحدد. أنصح الجميع بالتعامل معهم.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  },
  {
    id: 2,
    name: 'سارة الخالد',
    role: 'مصممة داخلية',
    content:
      'كمصممة داخلية، أبحث دائماً عن الجودة والتميز.ال حناوي  يقدم منتجات راقية تفوق التوقعات. شكراً لكم!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  },
  {
    id: 3,
    name: 'خالد العتيبي',
    role: 'رجل أعمال',
    content:
      'جهزت مكتبي بالكامل منال حناوي . الأثاث أنيق وعملي، وفريق العمل محترف ومتعاون. شكراً على الخدمة المميزة.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            آراء <span className="text-accent">عملائنا</span>
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            نفخر بثقة عملائنا ونسعى دائماً لتقديم أفضل تجربة
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 text-center">
                    <Quote
                      size={48}
                      className="mx-auto mb-6 text-accent opacity-50"
                    />
                    <p className="text-lg md:text-xl leading-relaxed mb-8 text-primary-foreground/90">
                      {testimonial.content}
                    </p>
                    <div className="flex items-center justify-center gap-4">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-accent"
                      />
                      <div className="text-right">
                        <h4 className="font-bold text-lg">{testimonial.name}</h4>
                        <p className="text-primary-foreground/70 text-sm">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={goToNext}
            className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:scale-110 transition-transform"
          >
            <ChevronRight size={24} />
          </button>
          <button
            onClick={goToPrevious}
            className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:scale-110 transition-transform"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-accent w-8'
                    : 'bg-primary-foreground/30 hover:bg-primary-foreground/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

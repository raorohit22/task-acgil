import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import heroImage from '@/assets/hero-img.jpg';

const HeroSection = () => {
  return (
    <section className="relative flex flex-col justify-center max-h-screen">
      <div className="mx-auto px-4 tablet:px-6 desktop:px-8 w-full grid tablet:grid-cols-2 gap-8 tablet:gap-12 items-center pb-10">

        {/* Content - Left Side */}
        <div className="animate-fade-in-up desktop:pr-8">
          <div className="mb-4">
            <span className="inline-flex items-center px-4 py-2 rounded-full
             text-xs mobile:text-sm tablet:text-base font-medium bg-primary/10 text-primary border border-primary/20 animate-fade-in">
              🚀 Innovating for Tomorrow
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl mobile:text-3xl tablet:text-4xl desktop:text-5xl font-bold text-foreground mb-4 leading-tight animate-fade-in-up">
            Innovating Solutions for Tomorrow
          </h1>

          {/* Subtitle */}
          <p className="text-sm desktop:text-base text-muted-foreground mb-6 max-w-2xl animate-fade-in-up-delay leading-relaxed">
            Empowering businesses with cutting-edge technology solutions.
            We transform ideas into reality through innovation, expertise, and commitment to excellence.
          </p>

          {/* Buttons */}
          <div className="flex tablet:justify-start justify-center animate-fade-in-up-delay-2">
            <Button
              variant="hero"
              size="lg"
              className="group relative overflow-hidden bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 font-semibold hover:to-primary shadow-lg transition-all duration-300 hover:scale-100"
            >
              <span className="relative z-10 flex items-center">
                Get Started Today
                <ArrowRight className="ml-2 h-4 w-4 mobile:h-5 mobile:w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Button>
          </div>

        </div>

        {/* Hero Image - Right Side */}
        <div className="relative animate-fade-in-up-delay order-last">
          <div className="relative z-10">
            <div className="relative group">
              <img
                src={heroImage}
                alt="ACGIL Innovation Technology"
                loading="lazy"
                className="w-full h-[300px] mobile:h-[350px] tablet:h-[400px] desktop:h-[450px] wide:h-[500px] rounded-2xl max-w-full transition-transform duration-500 object-cover"
              />

            </div>
          </div>
        </div>

      </div>
    </section>


  );
};

export default HeroSection;
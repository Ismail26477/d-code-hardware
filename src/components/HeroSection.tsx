import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, CheckCircle } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const HeroSection = () => {
  const features = [
    "Premium Quality Products",
    "Competitive Pricing",
    "Expert Guidance",
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-surface to-muted">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233B7DDD' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 text-center lg:text-left">
            <AnimatedSection animation="fade-down" delay={100}>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Trusted Hardware Partner Since 2010
              </div>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-up" delay={200}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Complete Hardware Solutions for{" "}
                <span className="text-gradient">Construction & Interiors</span>
              </h1>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-up" delay={300}>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
                Premium quality hardware with competitive pricing and expert guidance. 
                Your one-stop destination for all construction and interior hardware needs.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={400}>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                {features.map((feature, index) => (
                  <div 
                    key={feature} 
                    className="flex items-center gap-2 text-sm text-foreground transition-all duration-300 hover:text-primary"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CheckCircle className="w-4 h-4 text-accent" />
                    {feature}
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={500}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/quotation">
                  <Button variant="hero" size="xl" className="w-full sm:w-auto gap-2 group">
                    Get Quotation
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/demo">
                  <Button variant="outline" size="xl" className="w-full sm:w-auto gap-2 group">
                    <Play className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                    Request Demo
                  </Button>
                </Link>
              </div>
            </AnimatedSection>

            {/* Trust Indicators */}
            <AnimatedSection animation="fade-up" delay={600}>
              <div className="flex items-center gap-8 justify-center lg:justify-start pt-4">
                <div className="text-center group cursor-default">
                  <p className="text-3xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">500+</p>
                  <p className="text-sm text-muted-foreground">Projects Completed</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center group cursor-default">
                  <p className="text-3xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">50+</p>
                  <p className="text-sm text-muted-foreground">Brands Available</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center group cursor-default">
                  <p className="text-3xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">14+</p>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Hero Visual */}
          <AnimatedSection animation="fade-left" delay={400} className="relative lg:pl-8">
            <div className="relative">
              {/* Main Image Placeholder */}
              <div className="aspect-square max-w-lg mx-auto bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl overflow-hidden shadow-xl hover-lift">
                <div className="w-full h-full flex items-center justify-center hero-gradient p-8">
                  <div className="text-center text-primary-foreground">
                    <div className="w-24 h-24 mx-auto mb-6 bg-primary-foreground/20 rounded-2xl flex items-center justify-center transition-transform duration-500 hover:rotate-12 hover:scale-110">
                      <span className="text-5xl font-bold">D</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">DCode Studio</h3>
                    <p className="text-primary-foreground/80">Premium Hardware Solutions</p>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 bg-card p-4 rounded-xl shadow-float border border-border animate-float hidden md:block hover-glow cursor-default">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Quality Assured</p>
                    <p className="text-xs text-muted-foreground">ISO Certified Products</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-card p-4 rounded-xl shadow-float border border-border hidden md:block hover-glow cursor-default" style={{ animation: "float 3s ease-in-out 1s infinite" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-bold">24h</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Quick Delivery</p>
                    <p className="text-xs text-muted-foreground">Fast & Reliable</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

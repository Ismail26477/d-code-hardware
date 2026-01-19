import { 
  BadgePercent, 
  Package, 
  BadgeCheck, 
  Truck, 
  Headphones,
  Users
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const features = [
  {
    icon: BadgePercent,
    title: "Competitive Pricing",
    description: "Best prices in the market with transparent pricing and no hidden costs.",
  },
  {
    icon: Package,
    title: "Bulk Order Support",
    description: "Special discounts and dedicated support for bulk and project orders.",
  },
  {
    icon: BadgeCheck,
    title: "Genuine Products",
    description: "100% authentic products from trusted brands with manufacturer warranty.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick delivery across the city with careful packaging and handling.",
  },
  {
    icon: Headphones,
    title: "After-Sales Support",
    description: "Dedicated support team for installation guidance and product queries.",
  },
  {
    icon: Users,
    title: "Expert Consultation",
    description: "Free consultation from our hardware experts for your project needs.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <AnimatedSection animation="fade-right">
              <span className="inline-block bg-accent/10 text-accent px-4 py-1 rounded-full text-sm font-medium mb-4">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Your Trusted Hardware Partner for Every Project
              </h2>
              <p className="text-muted-foreground mb-8">
                With over 14 years of experience, DCode Studio has been the preferred 
                choice for builders, contractors, architects, and homeowners. We combine 
                quality products with exceptional service to ensure your complete satisfaction.
              </p>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <AnimatedSection
                  key={feature.title}
                  animation="fade-up"
                  delay={index * 100}
                >
                  <div className="flex gap-4 group cursor-default">
                    <div className="w-12 h-12 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                      <feature.icon className="w-6 h-6 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1 transition-colors duration-300 group-hover:text-primary">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Visual */}
          <AnimatedSection animation="fade-left" delay={200} className="relative">
            <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl overflow-hidden hover-lift">
              <div className="w-full h-full flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 hero-gradient rounded-3xl flex items-center justify-center shadow-xl transition-transform duration-500 hover:rotate-6 hover:scale-105">
                    <BadgeCheck className="w-16 h-16 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Quality Assured</h3>
                  <p className="text-muted-foreground">Trusted by 500+ clients</p>
                  
                  <div className="mt-8 flex justify-center gap-4">
                    <div className="bg-card rounded-xl p-4 shadow-card hover-scale cursor-default">
                      <p className="text-2xl font-bold text-primary">98%</p>
                      <p className="text-xs text-muted-foreground">Satisfaction</p>
                    </div>
                    <div className="bg-card rounded-xl p-4 shadow-card hover-scale cursor-default">
                      <p className="text-2xl font-bold text-accent">4.9</p>
                      <p className="text-xs text-muted-foreground">Rating</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

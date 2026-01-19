import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import CTASection from "@/components/CTASection";
import { 
  BadgePercent, 
  Package, 
  BadgeCheck, 
  Truck, 
  Headphones,
  Users,
  ShieldCheck,
  Clock,
  Award,
  Handshake
} from "lucide-react";

const mainFeatures = [
  {
    icon: BadgePercent,
    title: "Competitive Pricing",
    description: "We offer the best prices in the market without compromising on quality. Our direct relationships with manufacturers allow us to pass on significant savings to our customers.",
  },
  {
    icon: Package,
    title: "Bulk Order Support",
    description: "Special discounts and dedicated support for bulk orders. Whether you're a builder, contractor, or developer, we have tailored pricing for large projects.",
  },
  {
    icon: BadgeCheck,
    title: "Genuine Products",
    description: "100% authentic products from trusted brands. Every item comes with manufacturer warranty and we maintain complete traceability for all products.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick and reliable delivery across the city. We ensure careful packaging and handling of all products to deliver them in perfect condition.",
  },
  {
    icon: Headphones,
    title: "After-Sales Support",
    description: "Our relationship doesn't end with the sale. We provide comprehensive after-sales support including installation guidance and warranty assistance.",
  },
  {
    icon: Users,
    title: "Expert Consultation",
    description: "Free consultation from our hardware experts. We help you choose the right products that fit your requirements and budget perfectly.",
  },
];

const additionalBenefits = [
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "All products undergo quality checks before delivery",
  },
  {
    icon: Clock,
    title: "Quick Response",
    description: "We respond to all inquiries within 2 hours",
  },
  {
    icon: Award,
    title: "14+ Years Experience",
    description: "Trusted expertise in hardware solutions",
  },
  {
    icon: Handshake,
    title: "Long-term Partnership",
    description: "We build lasting relationships with our clients",
  },
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Contractor, Mumbai",
    content: "DCode Studio has been our go-to hardware supplier for 5 years. Their quality and pricing are unmatched.",
  },
  {
    name: "Priya Sharma",
    role: "Interior Designer",
    content: "The product variety and expert guidance from DCode Studio helps me execute my designs perfectly.",
  },
  {
    name: "Amit Patel",
    role: "Builder, Thane",
    content: "Fast delivery and excellent after-sales support. They understand the urgency of construction projects.",
  },
];

const WhyUs = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-background via-surface to-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block bg-accent/10 text-accent px-4 py-1 rounded-full text-sm font-medium mb-4">
                Why Choose Us
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Your Success is Our Priority
              </h1>
              <p className="text-lg text-muted-foreground">
                With over 14 years of experience, DCode Studio has become the 
                preferred choice for quality hardware solutions. Here's why our 
                clients trust us for their projects.
              </p>
            </div>
          </div>
        </section>

        {/* Main Features */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mainFeatures.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card rounded-2xl p-6 border border-border hover:shadow-card transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Benefits */}
        <section className="py-16 md:py-24 bg-surface">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                More Reasons to Choose Us
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {additionalBenefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="text-center p-6"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
                    <benefit.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
                Client Testimonials
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                What Our Clients Say
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="bg-card rounded-2xl p-6 border border-border"
                >
                  <p className="text-muted-foreground mb-6 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-semibold">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default WhyUs;

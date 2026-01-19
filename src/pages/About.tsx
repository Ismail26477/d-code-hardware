import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import CTASection from "@/components/CTASection";
import { Building2, Users, Award, Target, CheckCircle } from "lucide-react";

const stats = [
  { value: "14+", label: "Years Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "50+", label: "Brand Partners" },
  { value: "98%", label: "Client Satisfaction" },
];

const values = [
  {
    icon: Award,
    title: "Quality First",
    description: "We source only genuine products from trusted manufacturers, ensuring durability and reliability in every product we sell.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Our dedicated team provides personalized service, understanding your unique requirements and offering tailored solutions.",
  },
  {
    icon: Target,
    title: "Expert Guidance",
    description: "With deep industry knowledge, we help you choose the right hardware for your residential, commercial, or industrial projects.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-background via-surface to-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
                About Us
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Your Trusted Partner in Hardware Solutions
              </h1>
              <p className="text-lg text-muted-foreground">
                DCode Studio is a leading private hardware showroom serving builders, 
                contractors, architects, interior designers, and homeowners with premium 
                quality construction and interior hardware products.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-primary">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                    {stat.value}
                  </p>
                  <p className="text-primary-foreground/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block bg-accent/10 text-accent px-4 py-1 rounded-full text-sm font-medium mb-4">
                  Our Story
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Building Trust Since 2010
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Founded in 2010, DCode Studio began with a simple mission: to provide 
                    quality hardware solutions with exceptional customer service. What started 
                    as a small showroom has grown into one of the region's most trusted 
                    hardware destinations.
                  </p>
                  <p>
                    Today, we serve a diverse clientele ranging from individual homeowners 
                    to large construction companies. Our extensive product range covers 
                    everything from basic door hardware to sophisticated modular kitchen 
                    solutions.
                  </p>
                  <p>
                    We pride ourselves on understanding our customers' needs and providing 
                    expert guidance to help them make informed decisions. Our commitment to 
                    quality and service has earned us the trust of over 500 satisfied clients.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl overflow-hidden">
                  <div className="w-full h-full hero-gradient flex items-center justify-center">
                    <Building2 className="w-24 h-24 text-primary-foreground/50" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-24 bg-surface">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
                Our Values
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                What Drives Us
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="bg-card rounded-2xl p-8 border border-border text-center"
                >
                  <div className="w-16 h-16 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block bg-accent/10 text-accent px-4 py-1 rounded-full text-sm font-medium mb-4">
                  Our Services
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  What We Offer
                </h2>
              </div>

              <div className="space-y-4">
                {[
                  "Comprehensive product range for residential, commercial & industrial projects",
                  "Free consultation and product recommendations",
                  "Bulk order support with special pricing",
                  "Product demonstrations at showroom or site",
                  "Fast delivery with careful handling",
                  "After-sales support and installation guidance",
                  "Custom hardware solutions for unique requirements",
                ].map((service) => (
                  <div
                    key={service}
                    className="flex items-start gap-3 bg-card rounded-lg p-4 border border-border"
                  >
                    <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <span className="text-foreground">{service}</span>
                  </div>
                ))}
              </div>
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

export default About;

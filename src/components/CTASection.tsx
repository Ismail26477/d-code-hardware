import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const CTASection = () => {
  return (
    <section className="py-16 md:py-24 hero-gradient relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 38.59l2.83-2.83 1.41 1.41L1.41 40H0v-1.41zM0 1.4l2.83 2.83 1.41-1.41L1.41 0H0v1.41zM38.59 40l-2.83-2.83 1.41-1.41L40 38.59V40h-1.41zM40 1.41l-2.83 2.83-1.41-1.41L38.59 0H40v1.41zM20 18.6l2.83-2.83 1.41 1.41L21.41 20l2.83 2.83-1.41 1.41L20 21.41l-2.83 2.83-1.41-1.41L18.59 20l-2.83-2.83 1.41-1.41L20 18.59z'/%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary-foreground/20 rounded-full animate-float" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-primary-foreground/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-primary-foreground/20 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 relative">
        <AnimatedSection animation="zoom-in" className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8">
            Get in touch with our experts for personalized hardware solutions. 
            We offer free consultations and competitive quotations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/quotation">
              <Button variant="hero" size="xl" className="w-full sm:w-auto gap-2 bg-accent hover:bg-orange-hover group">
                Get Free Quotation
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>
            <a href="tel:+919876543210">
              <Button variant="heroOutline" size="xl" className="w-full sm:w-auto gap-2 group">
                <Phone className="w-5 h-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                Call Us Now
              </Button>
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-primary-foreground/80">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary-foreground transition-colors duration-300 group"
            >
              <MessageCircle className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              WhatsApp Us
            </a>
            <span className="w-1 h-1 bg-primary-foreground/40 rounded-full" />
            <span>Response within 2 hours</span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CTASection;

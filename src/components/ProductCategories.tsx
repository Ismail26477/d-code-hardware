import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  DoorOpen, 
  Armchair, 
  Bath, 
  ChefHat, 
  Shield, 
  ArrowRight,
  Wrench
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const categories = [
  {
    icon: DoorOpen,
    name: "Door Hardware",
    description: "Handles, locks, hinges, door closers, and premium door accessories",
    products: "200+ Products",
  },
  {
    icon: Armchair,
    name: "Furniture Fittings",
    description: "Drawer slides, cabinet hinges, knobs, handles, and furniture mechanisms",
    products: "350+ Products",
  },
  {
    icon: Bath,
    name: "Bathroom Accessories",
    description: "Towel rails, soap dispensers, grab bars, and bathroom fittings",
    products: "150+ Products",
  },
  {
    icon: ChefHat,
    name: "Modular Kitchen Hardware",
    description: "Baskets, organizers, tandem boxes, lift systems, and kitchen solutions",
    products: "280+ Products",
  },
  {
    icon: Shield,
    name: "Safety & Security",
    description: "Digital locks, safes, CCTV mounts, and security hardware",
    products: "100+ Products",
  },
  {
    icon: Wrench,
    name: "Tools & Accessories",
    description: "Professional tools, fasteners, adhesives, and installation accessories",
    products: "180+ Products",
  },
];

const ProductCategories = () => {
  return (
    <section className="py-16 md:py-24 bg-surface">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-up" className="text-center mb-12">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
            Our Products
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Complete Range of Hardware Solutions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From door hardware to modular kitchen solutions, we offer comprehensive 
            products for all your construction and interior needs.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <AnimatedSection
              key={category.name}
              animation="fade-up"
              delay={index * 100}
            >
              <div className="group bg-card rounded-2xl p-6 border border-border card-hover h-full">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <category.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {category.name}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {category.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {category.products}
                  </span>
                  <Link to="/products">
                    <Button variant="ghost" size="sm" className="gap-1 p-0 h-auto text-primary hover:text-accent group/btn">
                      Explore
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fade-up" delay={700} className="text-center mt-12">
          <Link to="/products">
            <Button variant="default" size="lg" className="gap-2 group">
              View All Products
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ProductCategories;

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  DoorOpen, 
  Armchair, 
  Bath, 
  ChefHat, 
  Shield, 
  Wrench,
  ArrowRight,
  Filter
} from "lucide-react";

const categories = [
  { id: "all", name: "All Products", icon: Filter },
  { id: "door", name: "Door Hardware", icon: DoorOpen },
  { id: "furniture", name: "Furniture Fittings", icon: Armchair },
  { id: "bathroom", name: "Bathroom Accessories", icon: Bath },
  { id: "kitchen", name: "Kitchen Hardware", icon: ChefHat },
  { id: "security", name: "Safety & Security", icon: Shield },
  { id: "tools", name: "Tools & Accessories", icon: Wrench },
];

const products = [
  {
    id: 1,
    name: "Premium Door Handle Set",
    category: "door",
    description: "Stainless steel mortise handle with rose for modern interiors",
    image: "/placeholder.svg",
  },
  {
    id: 2,
    name: "Soft-Close Cabinet Hinges",
    category: "furniture",
    description: "Heavy-duty soft-close hinges for kitchen and wardrobe cabinets",
    image: "/placeholder.svg",
  },
  {
    id: 3,
    name: "Towel Bar 24 Inch",
    category: "bathroom",
    description: "Premium stainless steel towel bar with wall mounting",
    image: "/placeholder.svg",
  },
  {
    id: 4,
    name: "Corner Carousel Unit",
    category: "kitchen",
    description: "360° rotating corner unit for modular kitchen storage",
    image: "/placeholder.svg",
  },
  {
    id: 5,
    name: "Digital Smart Lock",
    category: "security",
    description: "Fingerprint and PIN code smart lock with mobile app",
    image: "/placeholder.svg",
  },
  {
    id: 6,
    name: "Professional Tool Kit",
    category: "tools",
    description: "Complete installation tool kit for hardware professionals",
    image: "/placeholder.svg",
  },
  {
    id: 7,
    name: "Mortise Door Lock",
    category: "door",
    description: "Heavy-duty mortise lock with 3 keys and night latch",
    image: "/placeholder.svg",
  },
  {
    id: 8,
    name: "Drawer Slides 18 Inch",
    category: "furniture",
    description: "Full extension ball bearing drawer slides, 45kg capacity",
    image: "/placeholder.svg",
  },
  {
    id: 9,
    name: "Glass Shelf Bracket",
    category: "bathroom",
    description: "Chrome-finished glass shelf bracket set with hardware",
    image: "/placeholder.svg",
  },
  {
    id: 10,
    name: "Tall Unit Pull-Out",
    category: "kitchen",
    description: "Soft-close tall unit pull-out basket system",
    image: "/placeholder.svg",
  },
  {
    id: 11,
    name: "Video Door Bell",
    category: "security",
    description: "HD video doorbell with two-way audio and night vision",
    image: "/placeholder.svg",
  },
  {
    id: 12,
    name: "Mounting Hardware Kit",
    category: "tools",
    description: "Assorted screws, anchors, and fasteners for all applications",
    image: "/placeholder.svg",
  },
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts = activeCategory === "all" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-background via-surface to-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
                Our Products
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Premium Hardware Collection
              </h1>
              <p className="text-lg text-muted-foreground">
                Explore our comprehensive range of construction and interior hardware 
                products from leading brands worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  <category.icon className="w-4 h-4" />
                  {category.name}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-card transition-all duration-300"
                >
                  <div className="aspect-square bg-muted relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                      {categories.find(c => c.id === product.category)?.name}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground mt-2 mb-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    <Link to="/quotation">
                      <Button variant="accent" size="sm" className="w-full gap-2">
                        Get Price
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-12 text-center bg-surface rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Need Something Specific?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Can't find what you're looking for? Contact us with your requirements 
                and we'll help you find the perfect hardware solution.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/quotation">
                  <Button variant="default" size="lg" className="gap-2">
                    Request Custom Quote
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Products;

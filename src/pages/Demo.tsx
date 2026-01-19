import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Calendar, MapPin, CheckCircle, Play } from "lucide-react";

const productInterests = [
  "Door Hardware Solutions",
  "Furniture Fittings & Mechanisms",
  "Bathroom Accessories",
  "Modular Kitchen Systems",
  "Smart Locks & Security",
  "Complete Project Hardware",
];

const Demo = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    location: "",
    product: "",
    date: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: "Demo Request Submitted!",
      description: "Our team will contact you shortly to confirm your demo appointment.",
    });

    setFormData({
      name: "",
      mobile: "",
      location: "",
      product: "",
      date: "",
    });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-12 md:py-20 bg-gradient-to-br from-background via-surface to-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Form */}
              <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border order-2 lg:order-1">
                <div className="mb-8">
                  <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-3">
                    Book Demo
                  </span>
                  <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                    Request Product Demo
                  </h1>
                  <p className="text-muted-foreground">
                    Experience our products first-hand at our showroom or at your project site.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="mobile">Mobile Number *</Label>
                    <Input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      required
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="location">Your Location / Project Site</Label>
                    <Input
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City or full address"
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="product">Product Interest *</Label>
                    <select
                      id="product"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      required
                      className="mt-1.5 flex h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Select product category</option>
                      {productInterests.map((product) => (
                        <option key={product} value={product}>{product}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="date">Preferred Date</Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="mt-1.5"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    className="w-full gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Submitting..."
                    ) : (
                      <>
                        <Play className="w-5 h-5" />
                        Book Demo
                      </>
                    )}
                  </Button>
                </form>
              </div>

              {/* Info */}
              <div className="order-1 lg:order-2">
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    See Our Products in Action
                  </h2>
                  <p className="text-muted-foreground">
                    Book a personalized demo to experience the quality and functionality 
                    of our hardware products before making a decision.
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  {[
                    "Live demonstration of product features",
                    "Expert guidance and recommendations",
                    "Compare different brands and options",
                    "Get answers to all your questions",
                    "Demo at showroom or your site",
                  ].map((benefit) => (
                    <div key={benefit} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">Showroom Demo</h4>
                    <p className="text-sm text-muted-foreground">
                      Visit our showroom to see our complete product range.
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
                      <Calendar className="w-5 h-5 text-accent" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">Site Demo</h4>
                    <p className="text-sm text-muted-foreground">
                      We can bring samples to your project site.
                    </p>
                  </div>
                </div>

                <div className="mt-8 bg-primary/5 rounded-xl p-6 border border-primary/20">
                  <h4 className="font-semibold text-foreground mb-2">
                    Showroom Hours
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    Monday - Saturday: 10:00 AM - 7:00 PM<br />
                    Sunday: 11:00 AM - 5:00 PM
                  </p>
                </div>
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

export default Demo;

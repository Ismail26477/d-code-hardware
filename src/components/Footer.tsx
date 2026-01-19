import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <span className="text-primary-foreground font-bold text-xl">D</span>
              </div>
              <span className="text-xl font-bold">
                D-Code <span className="text-primary">Studio</span>
              </span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Your trusted partner for premium construction and interior hardware solutions. 
              Quality products, competitive pricing, and expert guidance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-background/60 hover:text-primary transition-all duration-300 hover:scale-125">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-primary transition-all duration-300 hover:scale-125">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-primary transition-all duration-300 hover:scale-125">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "About Us", path: "/about" },
                { name: "Products", path: "/products" },
                { name: "Why Choose Us", path: "/why-us" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/70 hover:text-primary text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Products</h4>
            <ul className="space-y-3">
              {[
                "Door Hardware",
                "Furniture Fittings",
                "Bathroom Accessories",
                "Kitchen Hardware",
                "Safety & Security",
              ].map((product) => (
                <li key={product}>
                  <Link
                    to="/products"
                    className="text-background/70 hover:text-primary text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-background/70 text-sm">
                  123 Hardware Street, Industrial Area, Mumbai - 400001
                </span>
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-background/70 hover:text-primary text-sm transition-colors duration-300 group"
                >
                  <Phone className="w-5 h-5 text-primary shrink-0 transition-transform duration-300 group-hover:rotate-12" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@d-codestudio.com"
                  className="flex items-center gap-3 text-background/70 hover:text-primary text-sm transition-colors duration-300 group"
                >
                  <Mail className="w-5 h-5 text-primary shrink-0 transition-transform duration-300 group-hover:scale-110" />
                  info@d-codestudio.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm">
              © {new Date().getFullYear()} D-Code Studio. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="#" className="text-background/60 hover:text-primary text-sm transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="#" className="text-background/60 hover:text-primary text-sm transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

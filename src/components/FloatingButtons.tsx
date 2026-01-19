import { useState } from "react";
import { MessageCircle, X, HelpCircle, ChevronDown, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "What products do you offer?",
    answer: "We offer door hardware, furniture fittings, bathroom accessories, modular kitchen hardware, and safety & security products.",
  },
  {
    question: "Do you provide bulk orders?",
    answer: "Yes! We specialize in bulk orders for builders, contractors, and commercial projects with competitive pricing.",
  },
  {
    question: "How can I get a quotation?",
    answer: "You can request a quotation through our website form, WhatsApp, or by calling us directly.",
  },
  {
    question: "Do you offer product demos?",
    answer: "Yes, we offer product demonstrations at our showroom or at your project site. Book a demo through our website.",
  },
  {
    question: "What are your delivery options?",
    answer: "We provide fast delivery across the city with special arrangements for bulk orders. Contact us for delivery timelines.",
  },
];

const FloatingButtons = () => {
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <>
      {/* FAQ Chatbot */}
      <div className="fixed bottom-24 right-6 z-50">
        {isFaqOpen && (
          <div className="bg-card rounded-2xl shadow-float border border-border w-80 md:w-96 mb-4 animate-scale-in overflow-hidden">
            <div className="hero-gradient p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center animate-pulse">
                  <HelpCircle className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary-foreground">FAQ Assistant</h4>
                  <p className="text-primary-foreground/80 text-xs">Quick answers to common questions</p>
                </div>
              </div>
              <button
                onClick={() => setIsFaqOpen(false)}
                className="text-primary-foreground/80 hover:text-primary-foreground transition-all duration-300 hover:rotate-90"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 max-h-80 overflow-y-auto space-y-2">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className="border border-border rounded-lg overflow-hidden transition-all duration-300 hover:border-primary/30"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-3 text-left hover:bg-muted/50 transition-colors duration-300"
                  >
                    <span className="text-sm font-medium text-foreground pr-2">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-300 ${
                        expandedFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${
                      expandedFaq === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-3 pb-3 text-sm text-muted-foreground">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-border bg-muted/30">
              <p className="text-xs text-muted-foreground mb-2">Need more help?</p>
              <div className="flex gap-2">
                <Link to="/quotation" className="flex-1">
                  <Button variant="accent" size="sm" className="w-full gap-1 group">
                    <Send className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                    Get Quote
                  </Button>
                </Link>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="whatsapp" size="sm" className="w-full gap-1 group">
                    <MessageCircle className="w-3 h-3 transition-transform duration-300 group-hover:scale-110" />
                    Chat
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* FAQ Toggle Button */}
        <button
          onClick={() => setIsFaqOpen(!isFaqOpen)}
          className={`w-14 h-14 rounded-full hero-gradient shadow-float flex items-center justify-center transition-all duration-300 ${
            isFaqOpen ? "rotate-0 scale-100" : "animate-bounce-gentle hover:scale-110"
          }`}
        >
          <div className={`transition-transform duration-300 ${isFaqOpen ? "rotate-180" : ""}`}>
            {isFaqOpen ? (
              <X className="w-6 h-6 text-primary-foreground" />
            ) : (
              <HelpCircle className="w-6 h-6 text-primary-foreground" />
            )}
          </div>
        </button>
      </div>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919876543210?text=Hi, I'm interested in your hardware products"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full shadow-float flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl group"
      >
        <MessageCircle className="w-7 h-7 text-white transition-transform duration-300 group-hover:scale-110" />
        <span className="absolute right-full mr-3 bg-foreground text-background text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none">
          Chat with us
        </span>
        {/* Pulse ring effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
      </a>

      {/* Floating Quote Button - Mobile */}
      <Link
        to="/quotation"
        className="fixed bottom-6 left-6 z-50 md:hidden"
      >
        <Button variant="hero" size="lg" className="shadow-float gap-2 group">
          <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          Get Quote
        </Button>
      </Link>
    </>
  );
};

export default FloatingButtons;

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling past 600px (approx hero height)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToRegister = () => {
    const finalCTA = document.getElementById("register-section");
    finalCTA?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div 
      className={cn(
        "fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 transition-transform duration-300 md:hidden",
        isVisible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
        <div className="hidden sm:block">
          <p className="font-bold text-gray-900">Live Weight Loss Mastermind</p>
          <p className="text-xs text-gray-500">Free • Limited Seats</p>
        </div>
        <Button 
          onClick={scrollToRegister}
          className="w-full sm:w-auto bg-primary text-white font-semibold hover:bg-primary/90"
        >
          Reserve My Free Seat
        </Button>
      </div>
    </div>
  );
}
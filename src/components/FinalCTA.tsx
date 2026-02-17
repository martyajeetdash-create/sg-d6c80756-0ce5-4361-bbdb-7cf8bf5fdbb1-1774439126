import { Button } from "@/components/ui/button";

export function FinalCTA() {
  const handleScroll = () => {
    // This function will be attached to the form submission logic later
    console.log("Registered");
  };

  return (
    <section id="register-section" className="py-24 px-6 md:px-12 bg-primary text-white text-center">
      <div className="max-w-4xl mx-auto space-y-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
          Your 30-Day Transformation Starts With One Decision
        </h2>
        
        <p className="text-xl md:text-2xl text-emerald-100 max-w-2xl mx-auto">
          Don't let another month go by feeling stuck. Join us live and get the blueprint to sustainable fat loss.
        </p>

        <div className="pt-8 pb-4">
          <Button 
            size="lg"
            className="w-full sm:w-auto text-lg px-16 py-8 bg-accent hover:bg-accent/90 text-primary font-bold rounded-lg shadow-2xl hover:shadow-white/20 transition-all duration-300 transform hover:-translate-y-1"
            onClick={handleScroll}
          >
            Reserve My Free Seat Now
          </Button>
        </div>

        <p className="text-sm font-medium text-emerald-200">
          ⚠️ Registration closes when seats are full.
        </p>
      </div>
    </section>
  );
}
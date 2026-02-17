import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export function Hero() {
  const scrollToRegister = () => {
    const finalCTA = document.getElementById("register-section");
    finalCTA?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center py-20 px-6 md:px-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-emerald-50/30 to-white pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
                Lose 4–6 KG in 30 Days Using a{" "}
                <span className="text-primary">Habit-Based Fat Loss Framework</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
                A live free mastermind designed for busy professionals who want sustainable fat loss without regaining the weight.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 py-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm md:text-base font-medium text-gray-700">500+ Clients Coached</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm md:text-base font-medium text-gray-700">15 KG Personal Transformation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm md:text-base font-medium text-gray-700">Science-Backed Habit System</span>
              </div>
            </div>

            <div className="space-y-4">
              <Button 
                onClick={scrollToRegister}
                size="lg"
                className="w-full sm:w-auto text-lg px-12 py-7 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Reserve My Free Seat
              </Button>
              <p className="text-sm text-gray-500 max-w-md">
                100% Free. No Spam. No Hidden Charges. Limited live seats available.
              </p>
            </div>
          </div>

          <div className="relative lg:ml-12">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/10 to-emerald-100/50 aspect-[4/5] flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              <div className="relative text-center p-8 space-y-4">
                <div className="w-32 h-32 mx-auto rounded-full bg-white/90 shadow-xl flex items-center justify-center">
                  <span className="text-5xl">💪</span>
                </div>
                <p className="text-gray-600 font-medium">Professional Transformation Image</p>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Science-Backed</p>
                  <p className="text-sm text-gray-600">Proven Results</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
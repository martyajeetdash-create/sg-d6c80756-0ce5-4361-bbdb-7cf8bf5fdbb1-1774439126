import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const painPoints = [
  "You lose weight but gain it back every time.",
  "You feel uncomfortable in certain clothes.",
  "You start diets but cannot sustain them.",
  "You feel low energy throughout the day.",
  "You avoid social situations because of body confidence.",
  "You worry about long-term health problems."
];

export function PainPoints() {
  const scrollToRegister = () => {
    const finalCTA = document.getElementById("register-section");
    finalCTA?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 px-6 md:px-12 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-16">
          If This Sounds Like You, This Mastermind Is For You
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {painPoints.map((point, index) => (
            <Card key={index} className="p-8 bg-white border-2 border-gray-100 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">{point}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            onClick={scrollToRegister}
            size="lg"
            className="text-lg px-12 py-7 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Yes, I Want a Sustainable Solution
          </Button>
        </div>
      </div>
    </section>
  );
}
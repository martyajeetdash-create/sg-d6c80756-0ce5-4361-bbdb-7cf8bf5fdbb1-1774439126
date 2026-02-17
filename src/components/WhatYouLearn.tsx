import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const learnings = [
  "How to lose 4–6kg without strict dieting",
  "How to prevent rebound weight gain",
  "How to build a body-type aligned plan",
  "How to stay consistent without relying on motivation",
  "The weekly structure needed for predictable results"
];

export function WhatYouLearn() {
  const scrollToRegister = () => {
    const finalCTA = document.getElementById("register-section");
    finalCTA?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 px-6 md:px-12 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-16">
          Inside This Free Mastermind, You'll Discover:
        </h2>

        <div className="space-y-6 mb-12">
          {learnings.map((learning, index) => (
            <div key={index} className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <CheckCircle2 className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <p className="text-xl text-gray-700 leading-relaxed">{learning}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            onClick={scrollToRegister}
            size="lg"
            className="text-lg px-12 py-7 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Reserve My Free Seat
          </Button>
        </div>
      </div>
    </section>
  );
}
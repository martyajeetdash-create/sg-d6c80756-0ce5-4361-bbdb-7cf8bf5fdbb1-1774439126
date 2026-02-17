import { Card } from "@/components/ui/card";
import { CheckCircle2, Gift } from "lucide-react";

const bonuses = [
  {
    title: "30-Day Habit Tracker",
    type: "Digital Template",
    value: "₹2,999",
    description: "Track your daily wins and build momentum with this digital tracker."
  },
  {
    title: "Fat Loss Blueprint PDF",
    type: "E-Book",
    value: "₹4,999",
    description: "The complete science-backed guide to understanding your metabolism."
  },
  {
    title: "Live Q&A Clarity Session",
    type: "Live Coaching",
    value: "Priceless",
    description: "Get your specific questions answered directly by the trainer."
  }
];

export function Bonuses() {
  return (
    <section className="py-20 px-6 md:px-12 bg-gray-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#A3D65C_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-accent text-gray-900 font-bold text-sm mb-4">
            LIMITED TIME OFFER
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            When You Join, You Also Get:
          </h2>
          <p className="text-xl text-gray-400">Total Value: <span className="line-through decoration-red-500 decoration-2">₹15,000+</span> (Yours Free)</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {bonuses.map((bonus, index) => (
            <Card key={index} className="bg-gray-800 border-gray-700 text-white p-8 hover:bg-gray-750 transition-colors duration-300">
              <div className="w-14 h-14 rounded-lg bg-accent/20 flex items-center justify-center mb-6 text-accent">
                <Gift className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-accent">{bonus.title}</h3>
              <p className="text-sm font-medium text-gray-400 mb-4">{bonus.type}</p>
              <p className="text-gray-300 leading-relaxed mb-6">{bonus.description}</p>
              <div className="flex items-center gap-2 text-sm text-accent">
                <CheckCircle2 className="w-4 h-4" />
                <span>Included Free</span>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-lg font-medium text-gray-300">
            Included Free When You Register Today
          </p>
        </div>
      </div>
    </section>
  );
}
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul S.",
    age: "32",
    lost: "8kg",
    time: "45 Days",
    quote: "I never realized how much my daily habits were holding me back until I joined this mastermind. The framework just makes sense.",
    role: "Software Engineer"
  },
  {
    name: "Priya M.",
    age: "29",
    lost: "5kg",
    time: "30 Days",
    quote: "Finally a program that doesn't ask me to give up roti or rice. It's about balance and timing. Highly recommended!",
    role: "Marketing Manager"
  },
  {
    name: "Amit K.",
    age: "36",
    lost: "12kg",
    time: "90 Days",
    quote: "The metabolic awareness pillar changed everything for me. I'm eating more but losing weight. It feels like magic.",
    role: "Business Consultant"
  }
];

export function SocialProof() {
  return (
    <section className="py-20 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-16">
          Real People. Real Transformations.
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((item, index) => (
            <Card key={index} className="p-8 border-none shadow-lg bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="flex gap-1 text-yellow-500 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 leading-relaxed">"{item.quote}"</p>
              <div className="flex items-center gap-4 border-t border-gray-200 pt-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                  {item.name[0]}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{item.name}, {item.age}</p>
                  <p className="text-sm text-primary font-medium">Lost {item.lost} in {item.time}</p>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
import { Card } from "@/components/ui/card";

const pillars = [
  {
    number: "1",
    title: "Metabolic Awareness",
    description: "Understand how your body actually burns fat."
  },
  {
    number: "2",
    title: "Habit Rewiring",
    description: "Replace destructive patterns with sustainable behaviors."
  },
  {
    number: "3",
    title: "Nutrition Simplification",
    description: "No extreme dieting. Simple structured eating."
  },
  {
    number: "4",
    title: "Lifestyle Integration",
    description: "Build routines you can follow long-term."
  }
];

export function WhyFail() {
  return (
    <section className="py-20 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-8">
          Why Most People Fail at Weight Loss
        </h2>

        <p className="text-xl text-gray-600 text-center max-w-4xl mx-auto mb-16 leading-relaxed">
          Most diets focus on restriction. Most workout plans focus on intensity. But very few systems focus on <span className="font-semibold text-gray-900">habit design and sustainability</span> — which is why weight regain is common.
        </p>

        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-primary mb-12">
            The 4-Pillar Sustainable Fat Loss Framework
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {pillars.map((pillar) => (
              <Card key={pillar.number} className="p-8 bg-gradient-to-br from-white to-emerald-50/30 border-2 border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-2xl flex-shrink-0 shadow-lg">
                    {pillar.number}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-gray-900">{pillar.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
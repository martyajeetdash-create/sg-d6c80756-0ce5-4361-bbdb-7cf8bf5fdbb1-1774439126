import { CheckCircle2 } from "lucide-react";

export function AboutTrainer() {
  return (
    <section className="py-20 px-6 md:px-12 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              {/* Placeholder for trainer image */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <span className="text-lg font-medium">Trainer Image</span>
              </div>
              
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-bold text-xl">Your Coach</p>
                <p className="opacity-90">Fat Loss Specialist</p>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Meet Your Trainer
            </h2>
            <h3 className="text-xl text-primary font-medium">
              On a Mission to Help Busy Professionals Reclaim Their Health
            </h3>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              After struggling with weight fluctuations for years while working a corporate job, I developed a system that works with a busy lifestyle, not against it.
            </p>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              Now, I help professionals lose fat and keep it off using habit-based science, without hours in the gym or starving themselves.
            </p>

            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-1 rounded-full">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <span className="text-gray-700 font-medium">Personal 15kg Transformation</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-1 rounded-full">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <span className="text-gray-700 font-medium">500+ Clients Coached Successfully</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-1 rounded-full">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <span className="text-gray-700 font-medium">Certified Nutrition & Fitness Coach</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
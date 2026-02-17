import { Button } from "@/components/ui/button";
import { Check, Users, TrendingUp, Award } from "lucide-react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";

export function Hero() {
  const scrollToRegister = () => {
    const finalCTA = document.getElementById("final-cta");
    finalCTA?.scrollIntoView({ behavior: "smooth" });
  };

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.3
      }
    }
  };

  const buttonVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.5
      }
    },
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    tap: {
      scale: 0.98
    }
  };

  const badgeVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: (custom: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        delay: 0.7 + custom * 0.1
      }
    })
  };

  return (
    <section className="relative bg-white pt-20 pb-16 lg:pt-28 lg:pb-24 overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/30 via-transparent to-lime-50/20 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900"
            >
              Lose 4–6 KG in 30 Days Using a{" "}
              <span className="text-primary relative">
                Habit-Based Fat Loss Framework
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: 1.2, ease: "easeInOut" }}
                  className="absolute bottom-1 left-0 h-1 bg-accent"
                />
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 leading-relaxed"
            >
              A live free mastermind designed for busy professionals who want
              sustainable fat loss without regaining the weight.
            </motion.p>

            {/* Authority Strip */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 md:gap-6"
            >
              {[
                { icon: Users, text: "500+ Clients Coached", index: 0 },
                { icon: TrendingUp, text: "15 KG Personal Transformation", index: 1 },
                { icon: Award, text: "Science-Backed Habit System", index: 2 }
              ].map(({ icon: Icon, text, index }) => (
                <motion.div
                  key={text}
                  custom={index}
                  variants={badgeVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex items-center gap-2 text-sm md:text-base text-gray-700"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="font-medium">{text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              variants={buttonVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              whileTap="tap"
              className="space-y-3"
            >
              <Button
                onClick={scrollToRegister}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
              >
                Reserve My Free Seat
              </Button>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
                className="text-sm text-gray-500"
              >
                100% Free. No Spam. No Hidden Charges.{" "}
                <span className="font-semibold text-primary">
                  Limited live seats available.
                </span>
              </motion.p>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.6 }}
              className="flex items-center gap-4 pt-4"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.8 + i * 0.1, duration: 0.3 }}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white flex items-center justify-center text-white font-semibold text-xs"
                  >
                    {i === 4 ? "+" : ""}
                  </motion.div>
                ))}
              </div>
              <p className="text-sm text-gray-600">
                <span className="font-bold text-gray-900">500+</span> professionals
                transformed
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/transformation.png"
                alt="Before and After Transformation - 15 KG Weight Loss"
                width={800}
                height={1200}
                className="w-full h-auto object-cover"
                priority
              />
              
              {/* Floating badge on image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg"
              >
                <p className="text-sm font-semibold text-gray-900">
                  Real Transformation
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  15 KG Lost • Sustainable Results • No Extreme Dieting
                </p>
              </motion.div>
            </motion.div>

            {/* Decorative elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl -z-10"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.7, duration: 0.8 }}
              className="absolute -top-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
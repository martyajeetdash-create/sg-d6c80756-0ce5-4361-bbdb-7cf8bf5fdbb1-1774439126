import { useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    // Check if countdown was already started
    const startTime = localStorage.getItem("countdownStartTime");
    const now = Date.now();

    if (startTime) {
      const elapsed = Math.floor((now - parseInt(startTime)) / 1000);
      const remaining = 600 - elapsed;
      
      if (remaining <= 0) {
        setIsExpired(true);
        setTimeLeft(0);
      } else {
        setTimeLeft(remaining);
      }
    } else {
      localStorage.setItem("countdownStartTime", now.toString());
    }

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          setIsExpired(true);
          clearInterval(timer);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-3 px-4 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto flex items-center justify-center gap-3 flex-wrap text-center">
        <AlertCircle className="h-5 w-5 animate-pulse" />
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {!isExpired ? (
            <>
              <span className="font-semibold">⚠️ Limited Time Offer Expires In:</span>
              <div className="flex items-center gap-2 font-mono text-xl font-bold">
                <div className="bg-white/20 px-3 py-1 rounded">
                  {String(minutes).padStart(2, "0")}
                </div>
                <span>:</span>
                <div className="bg-white/20 px-3 py-1 rounded">
                  {String(seconds).padStart(2, "0")}
                </div>
              </div>
              <span className="font-semibold">| Price Increases to ₹2,999 After Countdown</span>
            </>
          ) : (
            <span className="font-semibold text-lg">
              ⚠️ Offer Expired - Price Now ₹2,999
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
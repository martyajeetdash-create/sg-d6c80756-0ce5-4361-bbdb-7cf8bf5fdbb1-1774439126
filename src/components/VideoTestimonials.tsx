import { useState } from "react";
import { Card } from "@/components/ui/card";
import { PlayCircle, Star } from "lucide-react";

interface VideoTestimonial {
  id: number;
  name: string;
  result: string;
  videoUrl: string;
  thumbnailText: string;
}

const testimonials: VideoTestimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    result: "Lost 8 KG in 45 Days",
    videoUrl: "", // Add YouTube URL here
    thumbnailText: "Working Professional, Mumbai"
  },
  {
    id: 2,
    name: "Rahul Verma",
    result: "Lost 12 KG in 60 Days",
    videoUrl: "", // Add YouTube URL here
    thumbnailText: "IT Manager, Bangalore"
  },
  {
    id: 3,
    name: "Anjali Desai",
    result: "Lost 6 KG in 30 Days",
    videoUrl: "", // Add YouTube URL here
    thumbnailText: "Marketing Executive, Delhi"
  }
];

export function VideoTestimonials() {
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  const getYouTubeEmbedUrl = (url: string) => {
    if (!url) return "";
    
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const videoId = match && match[2].length === 11 ? match[2] : null;
    
    return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0` : "";
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-accent/20 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Video Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Hear From Real People
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Watch authentic transformation stories from busy professionals just like you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              {/* Video Container */}
              <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20">
                {playingVideo !== testimonial.id ? (
                  // Thumbnail with play button
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/40 to-primary/20 backdrop-blur-sm">
                    <button
                      onClick={() => setPlayingVideo(testimonial.id)}
                      className="group relative mb-4"
                      aria-label={`Play testimonial from ${testimonial.name}`}
                    >
                      <div className="absolute inset-0 bg-white rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                      <PlayCircle className="relative h-16 w-16 text-white drop-shadow-2xl group-hover:scale-110 transition-transform cursor-pointer" />
                    </button>
                    <p className="text-white font-semibold text-center px-4">
                      {testimonial.thumbnailText}
                    </p>
                  </div>
                ) : (
                  // YouTube embed
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={getYouTubeEmbedUrl(testimonial.videoUrl) || "about:blank"}
                    title={`${testimonial.name} Testimonial`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                )}
              </div>

              {/* Testimonial Info */}
              <div className="p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">
                  {testimonial.name}
                </h3>
                <p className="text-primary font-semibold">
                  {testimonial.result}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-12 max-w-3xl mx-auto p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900 font-semibold mb-2">
            💡 Developer Note: Adding Your Testimonial Videos
          </p>
          <ol className="text-sm text-blue-800 space-y-2 ml-4 list-decimal">
            <li>Upload your testimonial videos to YouTube</li>
            <li>Copy each video URL</li>
            <li>Open <code className="bg-blue-100 px-1 rounded">src/components/VideoTestimonials.tsx</code></li>
            <li>Replace the empty <code className="bg-blue-100 px-1 rounded">videoUrl</code> values in the <code className="bg-blue-100 px-1 rounded">testimonials</code> array</li>
            <li>Update names and results to match your actual clients</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
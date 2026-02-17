import { useState } from "react";
import { Card } from "@/components/ui/card";
import { PlayCircle } from "lucide-react";

export function CoachNote() {
  const [videoUrl, setVideoUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract video ID from YouTube URL
  const getYouTubeEmbedUrl = (url: string) => {
    if (!url) return "";
    
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const videoId = match && match[2].length === 11 ? match[2] : null;
    
    return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0` : "";
  };

  const handlePlayClick = () => {
    // In production, you'll set your actual YouTube URL here
    // For now, this creates the iframe when play is clicked
    setIsPlaying(true);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Personal Message
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              A Note From Your Coach
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Before you join, I want to share my personal journey and what this mastermind means to me
            </p>
          </div>

          {/* Video Container - 70% of screen width */}
          <div className="w-full max-w-[70vw] mx-auto">
            <Card className="overflow-hidden shadow-2xl border-2 border-gray-200">
              <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20">
                {!isPlaying ? (
                  // Placeholder with play button
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/30 to-primary/10 backdrop-blur-sm">
                    <button
                      onClick={handlePlayClick}
                      className="group relative"
                      aria-label="Play video"
                    >
                      <div className="absolute inset-0 bg-white rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                      <PlayCircle className="relative h-24 w-24 text-white drop-shadow-2xl group-hover:scale-110 transition-transform cursor-pointer" />
                    </button>
                    <p className="mt-6 text-white font-semibold text-xl drop-shadow-lg">
                      Click to Play
                    </p>
                    <p className="mt-2 text-white/90 text-sm">
                      (Replace with your YouTube video URL)
                    </p>
                  </div>
                ) : (
                  // YouTube embed iframe
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={getYouTubeEmbedUrl(videoUrl) || "about:blank"}
                    title="Coach Note Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                )}
              </div>
            </Card>

            {/* Instructions for replacing placeholder */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>💡 Developer Note:</strong> To add your YouTube video:
              </p>
              <ol className="text-sm text-blue-800 mt-2 space-y-1 ml-4 list-decimal">
                <li>Upload your video to YouTube</li>
                <li>Copy the video URL</li>
                <li>Update the <code className="bg-blue-100 px-1 rounded">videoUrl</code> state in <code className="bg-blue-100 px-1 rounded">CoachNote.tsx</code></li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
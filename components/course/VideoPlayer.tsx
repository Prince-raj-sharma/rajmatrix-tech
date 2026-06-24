'use client';

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
}

export default function VideoPlayer({ videoUrl, title }: VideoPlayerProps) {
  return (
    <div className="bg-black rounded-2xl overflow-hidden shadow-xl">
      <div className="aspect-video">
        <video 
          controls 
          className="w-full h-full"
          preload="metadata"
        >
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="p-4 bg-slate-900 text-white text-sm">
        {title}
      </div>
    </div>
  );
}

import Image from "next/image";
import { FiImage } from "react-icons/fi";

export function ImageGallery() {
  // TODO: Add real screenshots to public/images/interviewiq/
  // and populate this array to replace the placeholder fallback.
  const images: string[] = [];

  if (images.length === 0) {
    return (
      <div className="w-full aspect-[16/9] rounded-2xl bg-surface-100 border border-border/50 flex flex-col items-center justify-center text-foreground-muted mb-24">
        <FiImage size={48} className="mb-4 opacity-50" />
        <p className="font-medium">Product Screenshots</p>
        <p className="text-sm opacity-70">Coming soon</p>
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
      {images.map((src, i) => (
        <div key={i} className="relative aspect-video rounded-2xl overflow-hidden border border-border/50 bg-surface-100">
          <Image 
            src={src} 
            alt={`InterviewIQ AI Screenshot ${i + 1}`} 
            fill 
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      ))}
    </div>
  );
}

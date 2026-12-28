import { siteConfig } from "@/lib/site-config";

export function FamilyVideo() {
  return (
    <div className="video-wrap">
      <div className="vid">
        <video
          poster={siteConfig.familyVideoPoster}
          controls
          playsInline
          preload="metadata"
          aria-label="A promise from Gpa"
        >
          <source src={siteConfig.familyVideoSrc} type="video/mp4" />
        </video>
      </div>
      <div className="caption">&quot;A promise from Gpa.&quot;</div>
    </div>
  );
}

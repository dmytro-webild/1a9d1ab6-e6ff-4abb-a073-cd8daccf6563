import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { primeVideo } from "@/components/kit/videoPlayback";

gsap.registerPlugin(ScrollTrigger);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type Stat = { value: string; label: string };

type HeroStatsTakeoverProps = {
  title?: string;
  description?: string;
  stats?: Stat[];
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  scrollLength?: string;
  highlight?: { label: string; value?: string; date?: string };
  primaryButton?: Button;
  secondaryButton?: Button;
  loader?: boolean;
  ariaLabel?: string;
  className?: string;
};

const HeroStatsTakeover = ({
  imageSrc = "https://storage.googleapis.com/webild/users/user_3MynJX2C4rXmxt1dLDbwExEpz8M/uploaded-1796332869630-x4khrr8v.jpg?_wi=1",
  imageAlt = "Glossy black Audi sports car with professional detailing finish",
  videoSrc = "https://videos.pexels.com/video-files/6158070/6158070-hd_1280_720_30fps.mp4",
  scrollLength = "250vh",
  ariaLabel,
  className,
}: HeroStatsTakeoverProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      setIsVideoLoaded(true);
      return;
    }
    primeVideo(video);

    const onReady = () => {
      setIsVideoLoaded(true);
      video.play().catch(() => {});
    };
    if (video.readyState >= 2) {
      setIsVideoLoaded(true);
      video.play().catch(() => {});
    } else {
      video.addEventListener("loadeddata", onReady, { once: true });
    }

    const timeout = setTimeout(() => setIsVideoLoaded(true), 6000);
    return () => {
      video.removeEventListener("loadeddata", onReady);
      clearTimeout(timeout);
    };
  }, [videoSrc]);

  useGSAP(
    () => {
      if (!isVideoLoaded) return;
      const video = videoRef.current;
      let progress = 0;

      const seek = () => {
        if (!video || !video.duration) return;
        const targetTime = video.duration * progress;
        if (Math.abs(video.currentTime - targetTime) > 0.02) {
          try {
            video.currentTime = targetTime;
          } catch {
            // Ignore frame seek exceptions on rapid scroll
          }
        }
      };

      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progress = self.progress;
          seek();
        },
      });

      const handleMeta = () => {
        ScrollTrigger.refresh();
        seek();
      };

      video?.addEventListener("seeked", seek);
      video?.addEventListener("loadedmetadata", handleMeta);

      return () => {
        trigger.kill();
        video?.removeEventListener("seeked", seek);
        video?.removeEventListener("loadedmetadata", handleMeta);
      };
    },
    { scope: sectionRef, dependencies: [isVideoLoaded], revertOnUpdate: true }
  );

  return (
    <div
      ref={sectionRef}
      className="relative bg-[#0a0a0a]"
      style={{ height: scrollLength }}
    >
      <section
        data-surface="deep"
        aria-label={ariaLabel || "Hero section"}
        className={cn("sticky top-0 flex h-svh w-full flex-col overflow-hidden bg-[#0a0a0a]", className)}
      >
        <video
          ref={videoRef}
          src={videoSrc}
          poster={imageSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 size-full object-cover object-center"
        />
        {imageAlt && <p className="sr-only">{imageAlt}</p>}
      </section>
    </div>
  );
};

export default HeroStatsTakeover;
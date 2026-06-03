import { type HTMLAttributes } from "react";
import { Button } from "../button/button";
import { cn } from "../../lib/cn";

export interface HeroCta {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface HeroProps extends HTMLAttributes<HTMLDivElement> {
  videoSrc?: string;
  imageSrc?: string;
  imageAlt?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  showProgress?: boolean;
  progressValue?: number;
  isPaused?: boolean;
  onPauseToggle?: () => void;
}

function HexagonalPauseButton({
  isPaused,
  onClick,
}: {
  isPaused: boolean;
  onClick: (() => void) | undefined;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPaused ? "Play video" : "Pause video"}
      style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
      className="absolute bottom-12 right-8 w-12 h-12 border border-white bg-transparent text-white flex items-center justify-center cursor-pointer"
    >
      {isPaused ? (
        <svg width="10" height="14" viewBox="0 0 10 14" fill="white" aria-hidden="true">
          <path d="M0 0L10 7L0 14V0Z" />
        </svg>
      ) : (
        <svg width="10" height="14" viewBox="0 0 10 14" fill="white" aria-hidden="true">
          <rect x="0" y="0" width="3" height="14" />
          <rect x="7" y="0" width="3" height="14" />
        </svg>
      )}
    </button>
  );
}

export function Hero({
  videoSrc,
  imageSrc,
  imageAlt = "",
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  showProgress = false,
  progressValue = 0,
  isPaused = false,
  onPauseToggle,
  className,
  ...props
}: HeroProps) {
  return (
    <div
      className={cn(
        "relative w-full h-screen bg-absolute-black overflow-hidden flex items-center justify-center",
        className,
      )}
      {...props}
    >
      {videoSrc && (
        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {!videoSrc && imageSrc && (
        <img
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-black/30" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 gap-6">
        {eyebrow && (
          <span className="text-label uppercase tracking-label text-white font-lambo">
            {eyebrow}
          </span>
        )}

        <h1 className="text-display leading-[0.92] uppercase font-normal text-white font-lambo m-0">
          {title}
        </h1>

        {subtitle && (
          <p className="text-body-lg leading-[1.56] text-white/80 font-lambo max-w-2xl m-0">
            {subtitle}
          </p>
        )}

        {(primaryCta ?? secondaryCta) && (
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            {primaryCta && (
              <Button
                variant="gold"
                size="lg"
                onClick={primaryCta.onClick}
                {...(primaryCta.href ? { as: "a", href: primaryCta.href } as unknown as object : {})}
              >
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button
                variant="ghost"
                size="lg"
                onClick={secondaryCta.onClick}
                {...(secondaryCta.href ? { as: "a", href: secondaryCta.href } as unknown as object : {})}
              >
                {secondaryCta.label}
              </Button>
            )}
          </div>
        )}
      </div>

      {(videoSrc ?? imageSrc) && (
        <HexagonalPauseButton isPaused={isPaused} onClick={onPauseToggle} />
      )}

      {showProgress && (
        <div
          role="progressbar"
          aria-valuenow={progressValue}
          aria-valuemin={0}
          aria-valuemax={100}
          className="absolute bottom-0 left-0 right-0 h-px bg-white/20"
        >
          <div
            className="h-full bg-white transition-all duration-300"
            style={{ width: `${progressValue}%` }}
          />
        </div>
      )}
    </div>
  );
}

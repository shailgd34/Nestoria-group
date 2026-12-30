'use client';

import NextImage, { type ImageProps as NextImageProps } from 'next/image';
import { useEffect, useRef, type VideoHTMLAttributes } from 'react';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { cn } from '@/lib/cn';
import { Typography } from './Typography';

export type MediaAspectRatio = '16/9' | '4/3' | '3/2' | '1/1' | '4/5' | 'auto';

const ASPECT_CLASSES: Record<MediaAspectRatio, string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '1/1': 'aspect-square',
  '4/5': 'aspect-[4/5]',
  auto: '',
};

export interface MediaImageProps extends Omit<NextImageProps, 'src' | 'alt'> {
  src?: NextImageProps['src'];
  alt: string;
  aspectRatio?: MediaAspectRatio;
  placeholderLabel?: string;
  containerClassName?: string;
}

/**
 * Architectural image frame with strict sharp corners and clean fallback surface
 * when a photography asset is pending.
 */
export function MediaImage({
  src,
  alt,
  aspectRatio = '4/3',
  placeholderLabel = 'Architectural Render Pending',
  containerClassName,
  className,
  fill = true,
  ...props
}: MediaImageProps) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-none bg-background-alt border border-border',
        ASPECT_CLASSES[aspectRatio],
        containerClassName
      )}
    >
      {src ? (
        <NextImage
          src={src}
          alt={alt}
          fill={fill}
          className={cn('object-cover', className)}
          {...props}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center"
        >
          <span className="h-6 w-6 border border-primary/40" aria-hidden="true" />
          <Typography variant="caption" tone="subtle" className="uppercase tracking-[0.12em]">
            {placeholderLabel}
          </Typography>
        </div>
      )}
    </div>
  );
}

export interface MediaVideoProps extends VideoHTMLAttributes<HTMLVideoElement> {
  src?: string;
  aspectRatio?: MediaAspectRatio;
  caption?: string;
  placeholderLabel?: string;
  containerClassName?: string;
}

/**
 * Responsive video frame that disables decorative autoplay under reduced-motion preferences.
 */
export function MediaVideo({
  src,
  aspectRatio = '16/9',
  caption,
  placeholderLabel = 'Architectural Film Pending',
  autoPlay = false,
  controls = true,
  muted = true,
  loop = false,
  playsInline = true,
  containerClassName,
  className,
  ...props
}: MediaVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotionPreference();
  const shouldAutoPlay = autoPlay && !prefersReducedMotion;

  useEffect(() => {
    if (prefersReducedMotion && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [prefersReducedMotion]);

  return (
    <figure className={cn('flex flex-col gap-2', containerClassName)}>
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-none bg-secondary border border-border',
          ASPECT_CLASSES[aspectRatio]
        )}
      >
        {src ? (
          <video
            ref={videoRef}
            src={src}
            autoPlay={shouldAutoPlay}
            controls={controls}
            muted={muted}
            loop={loop}
            playsInline={playsInline}
            className={cn('h-full w-full object-cover', className)}
            {...props}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <span className="h-6 w-6 border border-inverse/35" aria-hidden="true" />
            <Typography
              variant="caption"
              tone="inverse-muted"
              className="uppercase tracking-[0.12em]"
            >
              {placeholderLabel}
            </Typography>
          </div>
        )}
      </div>
      {caption && (
        <figcaption>
          <Typography variant="caption" tone="subtle">
            {caption}
          </Typography>
        </figcaption>
      )}
    </figure>
  );
}

export { MediaImage as Image, MediaVideo as Video };

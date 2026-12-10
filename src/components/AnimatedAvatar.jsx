import React, { useState } from 'react';

/**
 * AnimatedAvatar
 * Renders animated WebP avatars (waving, breathing, writing, seated sway, meadow scene)
 * as seamless video-like loops.
 *
 * Optional video upgrade:
 * Drop any .webm/.mp4 clip in `public/videos/` matching `videoSrc` (e.g., `/videos/about-me.webm`)
 * and it will auto-play muted in a loop, falling back to the animated WebP if not present.
 */
export default function AnimatedAvatar({
  animatedSrc,
  staticSrc,
  videoSrc,
  alt,
  className = '',
  wrapperClassName = '',
  float = false,
  allowPause = true,
}) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [paused, setPaused] = useState(false);

  const shouldUseVideo = Boolean(videoSrc) && !videoFailed;
  const imgSrc = paused && staticSrc ? staticSrc : animatedSrc;

  return (
    <div
      className={`relative select-none ${float ? 'animate-gentle-float' : ''} ${wrapperClassName}`}
      onClick={() => {
        if (!shouldUseVideo && staticSrc && allowPause) {
          setPaused((prev) => !prev);
        }
      }}
      title={staticSrc && !shouldUseVideo && allowPause ? 'Click to pause/play animation' : undefined}
    >
      {shouldUseVideo ? (
        <video
          src={videoSrc}
          poster={staticSrc || animatedSrc}
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoFailed(true)}
          className={className}
        />
      ) : (
        <img
          src={imgSrc}
          alt={alt}
          loading="eager"
          decoding="async"
          className={className}
        />
      )}
    </div>
  );
}

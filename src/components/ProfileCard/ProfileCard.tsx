import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import './ProfileCard.css';

export interface ProfileCardProps {
  avatarUrl: string;
  alt?: string;
  name?: string;
  title?: string;
  handle?: string;
  status?: string;
  contactText?: string;
  iconUrl?: string;
  holo?: number;
  glare?: number;
  tiltStrength?: number;
  parallax?: number;
  radius?: number;
  enableTilt?: boolean;
  intro?: boolean;
  showUserInfo?: boolean;
  enableMobileTilt?: boolean;
  mobileTiltSensitivity?: number;
  behindGlowEnabled?: boolean;
  behindGlowColor?: string;
  theme?: 'dark' | 'light';
  className?: string;
  imageClassName?: string;
  imagePosition?: string;
  onContactClick?: () => void;
}

const clamp = (value: number, min = 0, max = 100): number =>
  Math.min(Math.max(value, min), max);

const round = (value: number, precision = 3): number =>
  parseFloat(value.toFixed(precision));

const adjust = (
  value: number,
  fromMin: number,
  fromMax: number,
  toMin: number,
  toMax: number
): number =>
  round(toMin + ((toMax - toMin) * (value - fromMin)) / (fromMax - fromMin));

export default function ProfileCard({
  avatarUrl,
  alt = 'Profile photo',
  name,
  handle,
  status,
  contactText,
  iconUrl,
  holo = 0.8,
  glare = 0.5,
  tiltStrength = 12,
  parallax = 8,
  radius = 24,
  enableTilt = true,
  intro = true,
  showUserInfo = false,
  enableMobileTilt = false,
  mobileTiltSensitivity = 5,
  behindGlowEnabled = true,
  behindGlowColor = 'rgba(56, 189, 248, 0.45)',
  className = '',
  imageClassName = '',
  imagePosition = 'center 22%',
  onContactClick,
}: ProfileCardProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  // Smooth RAF spring state
  const rafRef = useRef<number | null>(null);
  const currentRef = useRef({ x: 50, y: 50, opacity: 0 });
  const targetRef = useRef({ x: 50, y: 50, opacity: 0 });

  const applyCardVars = useCallback(
    (percentX: number, percentY: number, opacity: number) => {
      const wrap = wrapRef.current;
      if (!wrap) return;

      const clampedX = clamp(percentX, 0, 100);
      const clampedY = clamp(percentY, 0, 100);
      const centerX = clampedX - 50;
      const centerY = clampedY - 50;

      const maxTilt = enableTilt ? tiltStrength : 0;
      const rotateY = round((centerX / 50) * maxTilt);
      const rotateX = round(-(centerY / 50) * maxTilt);

      const fromCenter = clamp(Math.hypot(centerY, centerX) / 50, 0, 1);

      wrap.style.setProperty('--pointer-x', `${round(clampedX)}%`);
      wrap.style.setProperty('--pointer-y', `${round(clampedY)}%`);
      wrap.style.setProperty('--pointer-from-center', `${round(fromCenter)}`);
      wrap.style.setProperty('--pointer-from-top', `${round(clampedY / 100)}`);
      wrap.style.setProperty('--pointer-from-left', `${round(clampedX / 100)}`);
      wrap.style.setProperty('--background-x', `${adjust(clampedX, 0, 100, 35, 65)}%`);
      wrap.style.setProperty('--background-y', `${adjust(clampedY, 0, 100, 35, 65)}%`);
      wrap.style.setProperty('--rotate-x', `${rotateX}deg`);
      wrap.style.setProperty('--rotate-y', `${rotateY}deg`);
      wrap.style.setProperty('--card-opacity', `${round(opacity)}`);
    },
    [enableTilt, tiltStrength]
  );

  const startAnimationLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const curr = currentRef.current;
      const targ = targetRef.current;
      const ease = 0.12;

      curr.x += (targ.x - curr.x) * ease;
      curr.y += (targ.y - curr.y) * ease;
      curr.opacity += (targ.opacity - curr.opacity) * ease;

      applyCardVars(curr.x, curr.y, curr.opacity);

      const settled =
        Math.abs(targ.x - curr.x) < 0.05 &&
        Math.abs(targ.y - curr.y) < 0.05 &&
        Math.abs(targ.opacity - curr.opacity) < 0.005;

      if (settled) {
        curr.x = targ.x;
        curr.y = targ.y;
        curr.opacity = targ.opacity;
        applyCardVars(curr.x, curr.y, curr.opacity);
        rafRef.current = null;
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [applyCardVars]);

  // Initial subtle intro sweep on mount
  useEffect(() => {
    if (!intro || !enableTilt) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    targetRef.current = { x: 70, y: 32, opacity: 0.85 };
    startAnimationLoop();

    const resetTimer = window.setTimeout(() => {
      targetRef.current = { x: 50, y: 50, opacity: 0 };
      startAnimationLoop();
    }, 900);

    return () => {
      window.clearTimeout(resetTimer);
    };
  }, [intro, enableTilt, startAnimationLoop]);

  // Optional mobile device-orientation tilt
  useEffect(() => {
    if (!enableMobileTilt || !enableTilt) return;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta === null || event.gamma === null) return;
      const gamma = clamp(event.gamma, -45, 45);
      const beta = clamp(event.beta - 45, -45, 45);
      const factor = mobileTiltSensitivity / 5;
      const percentX = clamp(50 + gamma * factor, 0, 100);
      const percentY = clamp(50 + beta * factor, 0, 100);

      targetRef.current = { x: percentX, y: percentY, opacity: 0.9 };
      startAnimationLoop();
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [enableMobileTilt, enableTilt, mobileTiltSensitivity, startAnimationLoop]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const shell = shellRef.current;
    if (!shell) return;
    const rect = shell.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const percentX = clamp(((e.clientX - rect.left) / rect.width) * 100, 0, 100);
    const percentY = clamp(((e.clientY - rect.top) / rect.height) * 100, 0, 100);

    targetRef.current = { x: percentX, y: percentY, opacity: 1 };
    startAnimationLoop();
  };

  const handlePointerEnter = (e: ReactPointerEvent<HTMLDivElement>) => {
    setIsActive(true);
    handlePointerMove(e);
  };

  const handlePointerLeave = () => {
    setIsActive(false);
    targetRef.current = { x: 50, y: 50, opacity: 0 };
    startAnimationLoop();
  };

  const cardStyle = useMemo<CSSProperties>(() => {
    const vars: Record<string, string> = {
      '--card-radius': `${radius}px`,
      '--holo-strength': `${holo}`,
      '--glare-strength': `${glare}`,
      '--parallax-strength': `${parallax}px`,
      '--behind-glow-color': behindGlowColor,
    };

    if (iconUrl) {
      vars['--icon-pattern'] = `url(${iconUrl})`;
    }

    return vars as CSSProperties;
  }, [radius, holo, glare, parallax, behindGlowColor, iconUrl]);

  const hasFooterInfo = Boolean(showUserInfo && (handle || status || contactText));

  return (
    <div
      ref={wrapRef}
      style={cardStyle}
      className={`pc-card-wrapper ${isActive ? 'is-active' : ''} ${className}`}
    >
      {behindGlowEnabled && <div className="pc-behind" aria-hidden="true" />}

      <div
        ref={shellRef}
        className="pc-card-shell"
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="pc-card">
          <div className="pc-inside">
            <div className="pc-avatar-content">
              <img
                src={avatarUrl}
                alt={alt || name || 'Profile picture'}
                className={`pc-avatar ${imageClassName}`}
                style={{ objectPosition: imagePosition }}
                loading="eager"
                draggable={false}
              />
            </div>

            {hasFooterInfo && <div className="pc-vignette" aria-hidden="true" />}
            {holo > 0 && (
              <>
                <div className="pc-shine" aria-hidden="true" />
                <div className="pc-pattern" aria-hidden="true" />
              </>
            )}
            {glare > 0 && <div className="pc-glare" aria-hidden="true" />}

            {hasFooterInfo && (
              <div className="pc-user-info">
                <div className="pc-user-details">
                  <div className="pc-mini-avatar">
                    <img src={avatarUrl} alt={name || handle || 'Avatar'} draggable={false} />
                  </div>
                  <div className="pc-user-text">
                    {handle && <span className="pc-handle">{handle}</span>}
                    {status && (
                      <span className="pc-status">
                        <span className="pc-status-dot" aria-hidden="true" />
                        <span>{status}</span>
                      </span>
                    )}
                  </div>
                </div>

                {contactText && onContactClick && (
                  <button
                    type="button"
                    className="pc-contact-btn"
                    onClick={onContactClick}
                  >
                    {contactText}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

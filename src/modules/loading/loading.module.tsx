import React from "react";

type DentalLoadingSpinnerProps = {
  show?: boolean;
  size?: string | number;
  overlayOpacity?: number;
};

const DentalLoadingSpinner: React.FC<DentalLoadingSpinnerProps> = ({
  show = true,
  size = '20vmin',
  overlayOpacity = 0.6,
}) => {
  if (!show) return null;

  const primaryWhite = '#FFFFFF';
  const accentBlue = '#4A90E2';
  const detailBlue = '#1C3A5A';

  const sizeValue = typeof size === 'number' ? `${size}px` : size;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: `rgba(255,255,255,${overlayOpacity})` }}
    >
      <div
        className="flex items-center justify-center"
        style={{ width: sizeValue, height: sizeValue }}
      >
        <svg
          viewBox="0 0 120 120"
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accentBlue} />
              <stop offset="100%" stopColor={detailBlue} />
            </linearGradient>
          </defs>

          <circle cx="60" cy="60" r="44" stroke={primaryWhite} strokeWidth="8" fill="none" opacity="0.08" />

          <g className="spinner-rotator">
            <circle
              className="spinner-arc"
              cx="60"
              cy="60"
              r="44"
              fill="none"
              stroke="url(#ringGradient)"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </g>

          <g className="face">
            <circle className="eye left-eye" cx="45" cy="50" r="4.5" fill={detailBlue} />
            <circle className="eye right-eye" cx="75" cy="50" r="4.5" fill={detailBlue} />

            <path
              className="mouth"
              d="M42 70 C52 82, 68 82, 78 70"
              fill="none"
              stroke={detailBlue}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>

        <style>{`
          .spinner-rotator {
            transform-origin: 60px 60px;
            animation: spin 1.6s linear infinite;
          }
          .spinner-arc {
            stroke-dasharray: 138 300;
            stroke-dashoffset: 0;
            transform-origin: 60px 60px;
            animation: arcPulse 1.6s ease-in-out infinite;
          }
          .eye {
            opacity: 0;
            transform-origin: center;
            animation: eyeFade 1s ease forwards 0.4s;
          }
          .mouth {
            stroke-dasharray: 80;
            stroke-dashoffset: 80;
            animation: mouthReveal 1.6s ease forwards 0.6s;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          @keyframes arcPulse {
            0% { stroke-dasharray: 20 300; stroke-dashoffset: 0; }
            50% { stroke-dasharray: 140 300; stroke-dashoffset: -20; }
            100% { stroke-dasharray: 20 300; stroke-dashoffset: -140; }
          }
          @keyframes eyeFade {
            to { opacity: 1; }
          }
          @keyframes mouthReveal {
            0% { stroke-dashoffset: 80; opacity: 0.25; transform: translateY(6px); }
            40% { opacity: 0.6; transform: translateY(2px); }
            100% { stroke-dashoffset: 0; opacity: 1; transform: translateY(0); }
          }
          @media (prefers-reduced-motion: reduce) {
            .spinner-rotator, .spinner-arc, .eye, .mouth { animation: none !important; }
          }
          svg { display: block; }
        `}</style>
      </div>
    </div>
  );
};

export default DentalLoadingSpinner;
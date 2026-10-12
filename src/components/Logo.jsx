import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

export default function Logo({
  logoUrl = siteConfig.visuals.logoUrl,
  brandName = siteConfig.brand.name,
  showText = true,
  className = '',
  iconClassName = '',
  textClassName = ''
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {logoUrl && !imageError ? (
        <img
          src={logoUrl}
          alt={brandName || '[Logo]'}
          className={`h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${iconClassName}`}
          onError={() => setImageError(true)}
        />
      ) : (
        <svg
          width="28"
          height="28"
          viewBox="0 0 256 256"
          fill="#cfa45a"
          xmlns="http://www.w3.org/2000/svg"
          className={`shrink-0 transition-transform duration-300 group-hover:rotate-45 ${iconClassName}`}
          aria-hidden="true"
        >
          <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
        </svg>
      )}

      {showText && (
        <span
          className={`text-gold-500 text-xl sm:text-2xl font-display italic tracking-widest font-bold select-none truncate max-w-[180px] sm:max-w-none ${textClassName}`}
        >
          {brandName}
        </span>
      )}
    </div>
  );
}

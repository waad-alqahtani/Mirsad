import React, { useState } from 'react';
import logoPng from '../assets/logo.png';
import { MIRSAD_LOGO_BASE64 } from '../assets/logoData';

interface LogoProps {
  className?: string;
  alt?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = "h-12 w-auto object-contain",
  alt = "مرصاد - Mirsad"
}) => {
  const sources = [
    logoPng,
    '/logo.png',
    '/logo.jpg',
    MIRSAD_LOGO_BASE64
  ];

  const [sourceIndex, setSourceIndex] = useState(0);

  const handleError = () => {
    if (sourceIndex < sources.length - 1) {
      setSourceIndex(prev => prev + 1);
    }
  };

  return (
    <img
      src={sources[sourceIndex]}
      alt={alt}
      onError={handleError}
      referrerPolicy="no-referrer"
      className={`select-none border-none outline-none shadow-none ring-0 rounded-none bg-transparent ${className}`}
    />
  );
};

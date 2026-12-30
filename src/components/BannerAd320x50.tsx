'use client';

import React, { useEffect, useRef } from 'react';

export default function BannerAd320x50() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear previous scripts on re-mount
    container.innerHTML = '';

    const configScript = document.createElement('script');
    configScript.type = 'text/javascript';
    configScript.text = `
      atOptions = {
        'key' : 'f136a9fe1da6c6183726927f03e4935c',
        'format' : 'iframe',
        'height' : 50,
        'width' : 320,
        'params' : {}
      };
    `;

    const invokeScript = document.createElement('script');
    invokeScript.type = 'text/javascript';
    invokeScript.setAttribute('data-cfasync', 'false');
    invokeScript.src = 'https://bauval.org/22/f136a9fe1da6c6183726927f03e4935c';

    container.appendChild(configScript);
    container.appendChild(invokeScript);

    return () => {
      container.innerHTML = '';
    };
  }, []);

  return (
    <div className="w-full flex justify-center items-center py-4">
      <div
        ref={containerRef}
        className="w-[320px] min-h-[50px] flex items-center justify-center overflow-hidden"
      />
    </div>
  );
}

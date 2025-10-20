import { useEffect } from 'react';

export function Favicon() {
  useEffect(() => {
    // Create SVG favicon that matches the logo
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#0bff96;stop-opacity:0.2" />
            <stop offset="100%" style="stop-color:#0bff96;stop-opacity:0.1" />
          </linearGradient>
        </defs>
        
        <!-- Background with glass effect -->
        <rect width="100" height="100" rx="20" fill="#0a0a0f"/>
        <rect width="100" height="100" rx="20" fill="url(#grad)"/>
        
        <!-- Border -->
        <rect width="100" height="100" rx="20" fill="none" stroke="#0bff96" stroke-width="2" opacity="0.3"/>
        
        <!-- TN Text -->
        <text x="50" y="60" font-family="Arial, sans-serif" font-weight="bold" font-size="40" fill="#0bff96" text-anchor="middle">T</text>
        <text x="70" y="60" font-family="Arial, sans-serif" font-weight="bold" font-size="28" fill="#0bff96" text-anchor="middle" opacity="0.7">N</text>
        
        <!-- Corner accent dot -->
        <circle cx="85" cy="15" r="4" fill="#0bff96" opacity="0.6"/>
      </svg>
    `;

    // Convert SVG to base64
    const base64 = btoa(svg);
    const faviconUrl = `data:image/svg+xml;base64,${base64}`;

    // Remove existing favicons
    const existingFavicons = document.querySelectorAll('link[rel*="icon"]');
    existingFavicons.forEach(favicon => favicon.remove());

    // Create and append new favicon
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    link.href = faviconUrl;
    document.head.appendChild(link);

    // Also add apple-touch-icon
    const appleLink = document.createElement('link');
    appleLink.rel = 'apple-touch-icon';
    appleLink.href = faviconUrl;
    document.head.appendChild(appleLink);

    // Update page title
    document.title = 'Tosseq Naqvi - Web Developer Portfolio';
  }, []);

  return null;
}

'use client';

import { useState } from 'react';

type Props = {
  href: string;
  title: string;
};

export const DownloadPdf = ({ href, title }: Props) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isDownloading) return;

    try {
      setIsDownloading(true);
      const response = await fetch(href);

      if (!response.ok) {
        throw new Error('Failed to fetch file');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = title.endsWith('.pdf') ? title : `${title}.pdf`;
      document.body.appendChild(link);
      link.click();

      window.URL.revokeObjectURL(url);
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading the PDF:', error);
      // Fallback: open in new tab if fetch fails (e.g. CORS issue)
      window.open(href, '_blank', 'noopener,noreferrer');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <a
      href={href}
      onClick={handleDownload}
      className={`flex items-center justify-between p-5 rounded-2xl bg-white border border-brand-text/10 shadow-sm transition-colors group ${
        isDownloading ? 'opacity-70 cursor-wait' : 'hover:border-brand-blue/30'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="h-10 w-10 shrink-0 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
          {isDownloading ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-spin"
            >
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          )}
        </div>
        <div>
          <h3 className="font-bold text-brand-text group-hover:text-brand-blue transition-colors">
            {title}
          </h3>
          <p className="text-xs text-brand-text/50">PDF Document</p>
        </div>
      </div>
      <span className="text-brand-blue text-sm font-bold">
        {isDownloading ? 'Downloading...' : 'Download'}
      </span>
    </a>
  );
};

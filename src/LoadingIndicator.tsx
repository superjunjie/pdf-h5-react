import { useId } from 'react';

/**
 * 内置加载动效：一张正在被「扫描」的 PDF 纸页。
 * 纯 SVG + CSS 动画，不引第三方库；prefers-reduced-motion 时退化为静态图。
 */
export function LoadingIndicator() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const beamId = `pdfv-beam-${uid}`;
  const clipId = `pdfv-clip-${uid}`;
  const sheetPath = 'M26 8 H58 L76 26 V98 Q76 104 70 104 H26 Q20 104 20 98 V14 Q20 8 26 8 Z';

  return (
    <div className="pdfv-status pdfv-loading" role="status" aria-label="加载中">
      <svg className="pdfv-loader" viewBox="0 0 96 112" width="96" height="112" aria-hidden="true">
        <defs>
          <linearGradient id={beamId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4d8bff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#4d8bff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#4d8bff" stopOpacity="0" />
          </linearGradient>
          <clipPath id={clipId}>
            <path d={sheetPath} />
          </clipPath>
        </defs>

        <ellipse className="pdfv-loader-shadow" cx="48" cy="108" rx="26" ry="3.5" />

        <g className="pdfv-loader-sheet">
          <path className="pdfv-loader-paper" d={sheetPath} />
          <path className="pdfv-loader-fold" d="M58 8 L76 26 H64 Q58 26 58 20 Z" />

          <g clipPath={`url(#${clipId})`}>
            <rect className="pdfv-loader-line pdfv-loader-line-1" x="30" y="40" width="36" height="4" rx="2" />
            <rect className="pdfv-loader-line pdfv-loader-line-2" x="30" y="50" width="30" height="4" rx="2" />
            <rect className="pdfv-loader-line pdfv-loader-line-3" x="30" y="60" width="36" height="4" rx="2" />
            <rect className="pdfv-loader-line pdfv-loader-line-4" x="30" y="70" width="22" height="4" rx="2" />
            <rect className="pdfv-loader-line pdfv-loader-line-5" x="30" y="80" width="32" height="4" rx="2" />
            <rect className="pdfv-loader-beam" x="20" y="-26" width="56" height="26" fill={`url(#${beamId})`} />
          </g>
        </g>
      </svg>
    </div>
  );
}
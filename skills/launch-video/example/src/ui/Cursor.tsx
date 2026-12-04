/** macOS-style pointer, drawn in screen coordinates so it zooms with the camera. */
export function Cursor({ x, y, opacity, clicks, t }: { x: number; y: number; opacity: number; clicks: number[]; t: number }) {
  if (opacity <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: x, top: y, opacity, pointerEvents: 'none' }}>
      <svg
        width={22}
        height={26}
        viewBox="0 0 22 26"
        style={{ position: 'absolute', left: -3, top: -2, filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.3))' }}
      >
        <path d="M3 2 L3 20 L7.6 15.8 L10.6 23 L13.6 21.7 L10.7 14.7 L17 14.7 Z" fill="#111" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
      </svg>
    </div>
  );
}

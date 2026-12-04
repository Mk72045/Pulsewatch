// The shared width of the landing page: centred, with side padding.
// It grows on large screens so a wide display is used, but stops at 90rem
// (1440px), because very long lines of text are hard to read.
export default function Container({ className = "", children }) {
  return (
    <div
      className={`mx-auto w-full max-w-6xl px-4 md:px-6 xl:max-w-7xl xl:px-8 2xl:max-w-360 ${className}`}
    >
      {children}
    </div>
  );
}

// The width of a full-width app page: centred, with side padding. It grows
// on large screens, but stops at 90rem (1440px) because very long lines are
// hard to read. The same widths as the Home page container.
export default function PageContainer({ className = "", children }) {
  return (
    <div
      className={`mx-auto w-full max-w-6xl px-4 md:px-6 xl:max-w-7xl xl:px-8 2xl:max-w-[90rem] ${className}`}
    >
      {children}
    </div>
  );
}

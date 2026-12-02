// The shared width of the landing page: centred, with side padding.
export default function Container({ className = "", children }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 md:px-6 ${className}`}>
      {children}
    </div>
  );
}

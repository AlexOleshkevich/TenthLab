export default function Main({ children, className = '' }) {
  return (
    <main className={`flex-1 w-full ${className}`}>
      {children}
    </main>
  );
}

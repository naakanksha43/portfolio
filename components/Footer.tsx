export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-[920px] mx-auto px-8 flex justify-between text-xs text-text-muted">
        <span>&copy; {new Date().getFullYear()} Aakanksha</span>
        <span>built with next.js</span>
      </div>
    </footer>
  );
}

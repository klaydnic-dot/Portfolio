export function Footer() {
  return (
    <footer className="border-t border-border py-10 mt-10">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} Jervin Clyde D. Nicodemus. Crafted with React & Framer Motion.</div>
        <div className="font-mono text-xs">BSIT · PLV · Class of 2027</div>
      </div>
    </footer>
  );
}

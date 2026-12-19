export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-dark-200 dark:border-dark-800">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-dark-500">Built with React & Tailwind CSS</p>
        <p className="text-sm font-mono text-dark-500">
          &copy; {new Date().getFullYear()} Sourav Kumar Mahato
        </p>
      </div>
    </footer>
  );
}

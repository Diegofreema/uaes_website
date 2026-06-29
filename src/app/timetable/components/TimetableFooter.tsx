// TimetableFooter — simple, clean footer for the timetable section.
export function TimetableFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-400">
        <p>
          &copy; {new Date().getFullYear()} University of Agriculture &amp;
          Environmental Sciences, Umuagwo — Timetable Management System
        </p>
        <p>
          Powered by{' '}
          <a
            href="https://netpro.com.ng"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-500 hover:text-indigo-700 font-medium transition-colors"
          >
            Netpro Africa
          </a>
        </p>
      </div>
    </footer>
  );
}

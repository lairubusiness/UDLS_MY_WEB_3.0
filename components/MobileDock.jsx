export default function MobileDock() {
  const items = [
    ['⌂', '#home', 'Home'],
    ['◎', '#skills', 'Skills'],
    ['▣', '#projects', 'Projects'],
    ['✉', '#contact', 'Contact']
  ];
  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-2 rounded-full border border-white/10 bg-slate-950/80 p-2 shadow-2xl backdrop-blur-xl light:bg-white/90 light:border-slate-200 md:hidden">
      {items.map(([icon, href, label]) => (
        <a key={href} href={href} className="grid h-12 w-12 place-items-center rounded-full text-lg text-cyan-100 hover:bg-cyan-400/20 light:text-blue-700 light:hover:bg-blue-100" aria-label={label}>{icon}</a>
      ))}
    </div>
  );
}

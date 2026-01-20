export default function TechBadge({ name, colorClass }) {
  return (
    <span className={`px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-bold flex items-center gap-2 hover:scale-105 transition-transform cursor-default ${colorClass}`}>
      <span className={`w-2 h-2 rounded-full bg-current`}></span>
      {name}
    </span>
  );
}
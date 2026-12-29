export function MeshBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden bg-[#050807] pointer-events-none"
    >
      {/* User-provided background image */}
      <img
        src="/bg.jpg"
        alt=""
        className="w-full h-full object-cover object-center select-none"
      />

      {/* Very subtle tint to keep foreground text legible while preserving the background look */}
      <div className="absolute inset-0 bg-[#050807]/15" />
    </div>
  );
}

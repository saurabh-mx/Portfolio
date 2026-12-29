export default function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 contain-strict">
      <div className="absolute -top-[18%] -left-[12%] w-[520px] h-[520px] rounded-full bg-gradient-to-br from-indigo-600/18 via-purple-600/12 to-transparent blur-3xl transform-gpu" />
      <div className="absolute -bottom-[15%] -right-[10%] w-[480px] h-[480px] rounded-full bg-gradient-to-tl from-cyan-500/12 via-blue-600/8 to-transparent blur-3xl transform-gpu" />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
}

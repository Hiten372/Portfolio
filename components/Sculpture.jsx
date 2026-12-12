export default function Sculpture() {
  function tilt(event) {
    if (
      event.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty(
      "--y",
      ((event.clientX - rect.left) / rect.width - 0.5) * 28 + "deg",
    );
    el.style.setProperty(
      "--x",
      (0.5 - (event.clientY - rect.top) / rect.height) * 28 + "deg",
    );
  }
  return (
    <div
      className="sculpture relative mx-auto aspect-square w-full max-w-[500px]"
      aria-hidden="true"
      onPointerMove={tilt}
      onPointerLeave={(e) => e.currentTarget.removeAttribute("style")}
    >
      <div className="orbit absolute rounded-[50%] border border-indigo-400/45" />
      <div className="model absolute inset-[8%]">
        <img
          className="motion-safe:animate-float w-full"
          fetchPriority="high"
          src="/images/sculpture.webp"
          alt=""
        />
      </div>
      <i />
      <i />
      <i />
    </div>
  );
}

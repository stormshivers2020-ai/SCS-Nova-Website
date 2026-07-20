/** Fixed dark stage used by product demos (keeps cosmic look off the marketing site). */
export function DemoAmbient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 theme-demo" aria-hidden>
      <div className="demo-ambient cauris-ambient absolute inset-0">
        <div className="cauris-grid" />
        <div className="cauris-starfield animate-twinkle" />
        <div className="cauris-vignette" />
        <div className="cauris-grain" />
      </div>
    </div>
  );
}

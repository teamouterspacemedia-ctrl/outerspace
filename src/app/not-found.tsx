export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-black text-white px-8">
      <div className="text-center">
        <p className="text-xs tracking-[0.3em] text-zinc-500 mb-6">404</p>
        <h1 className="text-6xl md:text-8xl font-bold tracking-[0.06em] leading-none mb-6">
          NOTHING
          <br />
          OUT HERE
        </h1>
        <p className="text-sm tracking-[0.2em] text-zinc-400 max-w-md mx-auto">
          The page you are looking for does not exist.
        </p>
      </div>
      <a
        href="/"
        className="rounded-full border border-white/30 px-10 py-4 text-sm tracking-[0.2em] text-white/80 transition-all duration-300 hover:bg-white hover:text-black hover:border-white inline-block"
      >
        RETURN HOME
      </a>
    </div>
  );
}

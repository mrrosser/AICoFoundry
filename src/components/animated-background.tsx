export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 h-full w-full">
      <div className="relative h-full w-full bg-slate-950">
        <div className="absolute bottom-0 left-[-20%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.15),rgba(255,255,255,0))]"></div>
        <div className="absolute bottom-0 right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.15),rgba(255,255,255,0))]"></div>
      </div>
      <div className="absolute inset-0 z-0">
          <div className="absolute -top-1/4 left-0 h-1/2 w-1/2 animate-blob-1 rounded-full bg-primary/20 opacity-60 blur-3xl filter" />
          <div className="absolute -bottom-1/4 left-1/3 h-1/2 w-1/2 animate-blob-2 rounded-full bg-accent/20 opacity-60 blur-3xl filter" />
          <div className="absolute -top-1/4 right-0 h-1/2 w-1/2 animate-blob-3 rounded-full bg-secondary/20 opacity-60 blur-3xl filter" />
          <div className="absolute -bottom-1/4 right-1/3 h-1/2 w-1/2 animate-blob-4 rounded-full bg-destructive/20 opacity-60 blur-3xl filter" />
      </div>
    </div>
  );
}

import Link from "next/link";

const Header = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tighter text-zinc-900"
        >
          MYAPP<span className="text-emerald-500">.</span>
        </Link>

        <div className="flex items-center gap-8 text-sm font-medium text-zinc-600">
          <Link
            href="/post"
            className="group relative py-1 transition-colors hover:text-zinc-950"
          >
            Post
            <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-zinc-950 transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link
            href="/login"
            className="group relative py-1 transition-colors hover:text-zinc-950"
          >
            Login
            <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-zinc-950 transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link
            href="/signin"
            className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-transform duration-200 hover:scale-105 hover:bg-zinc-800 active:scale-95"
          >
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;

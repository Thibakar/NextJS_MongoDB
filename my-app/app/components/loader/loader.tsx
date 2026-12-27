
const Loader = () => {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-200 border-t-zinc-900" />
      <p className="mt-3 text-sm font-medium text-zinc-500">Loading users...</p>
    </div>
  );
};

export default Loader;

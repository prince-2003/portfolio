export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-svh bg-[var(--cream)] px-4 pb-16 pt-20 text-[var(--ink)] sm:px-6">
      <div className="mx-auto max-w-5xl border-[1.5px] border-[var(--ink)] bg-[var(--paper)] p-4 sm:p-8">
        {children}
      </div>
    </div>
  );
}

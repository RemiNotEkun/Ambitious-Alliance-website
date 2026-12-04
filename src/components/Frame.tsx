export default function Frame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto max-w-[1200px] rounded-3xl bg-white px-6 py-14 md:px-14 md:py-[72px] ${className}`}
    >
      {children}
    </div>
  );
}
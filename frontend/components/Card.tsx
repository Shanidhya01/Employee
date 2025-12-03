export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white shadow rounded-xl p-6">
      {children}
    </div>
  );
}

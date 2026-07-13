function StatsCard({ title, value }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h3 className="text-slate-500">{title}</h3>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  );
}

export default StatsCard;
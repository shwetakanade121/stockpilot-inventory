function StatsCard({ title, value, icon, iconBg }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-md hover:shadow-xl transition duration-300">
      <div className="flex items-center justify-between">

        <div>
          <h3 className="text-sm text-slate-500">{title}</h3>

          <p className="mt-2 text-3xl font-bold text-slate-800">
            {value}
          </p>
        </div>

        <div
          className={`h-14 w-14 rounded-full flex items-center justify-center text-white text-2xl ${iconBg}`}
        >
          {icon}
        </div>

      </div>
    </div>
  );
}

export default StatsCard;
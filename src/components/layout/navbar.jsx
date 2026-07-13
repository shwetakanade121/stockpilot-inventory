function Navbar() {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">
      <h1 className="text-2xl font-semibold text-slate-800">
        Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:border-blue-500"
        />

        <div className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          S
        </div>
      </div>
    </header>
  );
}

export default Navbar;
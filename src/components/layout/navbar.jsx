import { FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

const handleLogout = () => {
  navigate("/login");
};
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
        <button className="relative rounded-full p-2 hover:bg-gray-100">
  <FaBell className="text-xl text-slate-600" />

  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
    3
  </span>
</button>
        <div className="flex items-center gap-3">
  <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
    S
  </div>

  <div>
    <p className="font-semibold text-slate-700">Shweta</p>
    <p className="text-sm text-slate-500">Administrator</p>
  </div>
</div>
<button
  onClick={handleLogout}
  className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
>
  Logout
</button>
      </div>
    </header>
  );
}

export default Navbar;
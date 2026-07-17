import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <h2 className="text-2xl font-bold">StockPilot</h2>

      <nav className="mt-10">
        <ul className="space-y-4">
          <NavLink to="/dashboard">
  Dashboard
</NavLink>
<br/>
<br/>
          <NavLink to="/products">
  Products
</NavLink>
<br/>
<br/>
          <NavLink to="/categories">
  Categories
</NavLink>
<br/>
<br/>
           <NavLink to="/orders">
  Orders
</NavLink>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
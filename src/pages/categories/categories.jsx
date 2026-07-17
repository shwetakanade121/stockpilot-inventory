import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import { useState } from "react";
import categoriesData from "../../data/categories";

function Categories() {
  const [categories, setCategories] = useState(categoriesData);
  const [search, setSearch] = useState("");
  const filteredCategories = categories.filter((category) =>
  category.name.toLowerCase().includes(search.toLowerCase())
);
  const deleteCategory = (id) => {
  const updatedCategories = categories.filter(
    (category) => category.id !== id
  );

  setCategories(updatedCategories);
};
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 min-h-screen bg-slate-100">
        <Navbar />

        <div className="p-6">
          <h1 className="mb-6 text-3xl font-bold">Categories</h1>
          <div className="mb-6 rounded-xl bg-white p-6 shadow-md">
  <input
    type="text"
    placeholder="Search categories..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>


          <div className="rounded-xl bg-white p-6 shadow-md">
  <table className="w-full">
    <thead>
      <tr className="border-b text-left">
        <th className="py-3">Category</th>
        <th>Products</th>
        <th>Status</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>
      {filteredCategories.map((category) => (
        <tr key={category.id} className="border-b hover:bg-gray-50">
          <td className="py-3">{category.name}</td>
          <td>{category.products}</td>

          <td>
            <span
              className={`rounded-full px-3 py-1 text-sm ${
                category.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {category.status}
            </span>
          </td>
          <td>
  <button
    onClick={() => deleteCategory(category.id)}
    className="rounded-lg bg-red-500 px-3 py-1 text-white hover:bg-red-600"
  >
    Delete
  </button>
</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
        </div>
      </div>
    </div>
  );
}

export default Categories;
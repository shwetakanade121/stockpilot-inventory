const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    stock: 25,
    price: "₹799",
    status: "In Stock",
  },
  {
    id: 2,
    name: "Keyboard",
    category: "Electronics",
    stock: 10,
    price: "₹1,299",
    status: "Low Stock",
  },
  {
    id: 3,
    name: "Notebook",
    category: "Stationery",
    stock: 50,
    price: "₹99",
    status: "In Stock",
  },
  {
  id: 4,
  name: "USB Cable",
  category: "Accessories",
  stock: 0,
  price: "₹299",
  status: "Out of Stock",
  },
];

function RecentProductsTable() {
  return (
    <div className="mt-8 rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-semibold">Recent Products</h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b text-left">
            <th className="py-3">Product</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Price</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b hover:bg-gray-50">
              <td className="py-3">{product.name}</td>
              <td>{product.category}</td>
              <td>{product.stock}</td>
              <td>{product.price}</td>
              <td>
  <span
    className={`rounded-full px-3 py-1 text-sm font-medium ${
      product.status === "In Stock"
        ? "bg-green-100 text-green-700"
        : product.status === "Low Stock"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-red-100 text-red-700"
    }`}
  >
    {product.status}
  </span>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentProductsTable;
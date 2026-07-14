import { useState } from "react";
function Products() {
  const [products, setProducts] = useState([
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 799,
    stock: 25,
    status: "In Stock",
  },
  {
    id: 2,
    name: "Keyboard",
    category: "Electronics",
    price: 1299,
    stock: 10,
    status: "Low Stock",
  },
  {
    id: 3,
    name: "USB Cable",
    category: "Accessories",
    price: 299,
    stock: 0,
    status: "Out of Stock",
  },
]);
const addProduct = () => {
  const newProduct = {
    id: products.length + 1,
    name: "Headphones",
    category: "Electronics",
    price: 1999,
    stock: 15,
    status: "In Stock",
  };

  setProducts([...products, newProduct]);
};
  return (
    <div className="p-6">

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Products</h1>

        <button
  onClick={addProduct}
  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
>
  + Add Product
</button>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-md">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
       <div className="mt-6 rounded-xl bg-white p-6 shadow-md">
  <table className="w-full">
    <thead>
      <tr className="border-b text-left">
        <th className="py-3">Product Name</th>
        <th>Category</th>
        <th>Price</th>
        <th>Stock</th>
        <th>Status</th>
      </tr>
    </thead>

  <tbody>
        {products.map((product) => (
          <tr key={product.id} className="border-b hover:bg-gray-50">
           <td className="py-3">{product.name}</td>
           <td>{product.category}</td>
           <td>₹{product.price}</td>
           <td>{product.stock}</td>

      <td>
        <span
          className={`rounded-full px-3 py-1 text-sm ${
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
    </div>
  );
}

export default Products;
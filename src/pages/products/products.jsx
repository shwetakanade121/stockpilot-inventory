import { useState } from "react";
import productsData from "../../data/products";
function Products() {
const [products, setProducts] = useState(productsData);
const [newProduct, setNewProduct] = useState({
  name: "",
  category: "",
  price: "",
  stock: "",
});
const [searchTerm, setSearchTerm] = useState("");
const filteredProducts = products.filter((product) =>
  product.name.toLowerCase().includes(searchTerm.toLowerCase())
);
const [editingId, setEditingId] = useState(null);
const handleAddProduct = () => {
  if (
    !newProduct.name ||
    !newProduct.category ||
    !newProduct.price ||
    !newProduct.stock
  ) {
    alert("Please fill all fields");
    return;
  }
  if (editingId !== null) {
  const updatedProducts = products.map((product) =>
    product.id === editingId
      ? {
          ...product,
          ...newProduct,
          status:
            Number(newProduct.stock) > 10
              ? "In Stock"
              : Number(newProduct.stock) > 0
              ? "Low Stock"
              : "Out of Stock",
        }
      : product
  );

  setProducts(updatedProducts);

  setNewProduct({
    name: "",
    category: "",
    price: "",
    stock: "",
  });

  setEditingId(null);

  return;
}
  const product = {
    id: products.length + 1,
    ...newProduct,
    status: Number(newProduct.stock) > 10 ? "In Stock" : "Low Stock",
  };

  setProducts([...products, product]);

  setNewProduct({
    name: "",
    category: "",
    price: "",
    stock: "",
  });
};
const deleteProduct = (id) => {
  const updatedProducts = products.filter(
    (product) => product.id !== id
  );
   setProducts(updatedProducts);
};
const handleEditProduct = (product) => {
  setNewProduct({
    name: product.name,
    category: product.category,
    price: product.price,
    stock: product.stock,
  });

  setEditingId(product.id);
};
  return (
    <div className="p-6">

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Products</h1>

        <button
  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
>
  + Add Product
</button>
      </div>
      <div className="mb-6 rounded-xl bg-white p-6 shadow-md">
  <h2 className="mb-4 text-xl font-semibold">Add New Product</h2>

  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    <input
      type="text"
      placeholder="Product Name"
      value={newProduct.name}
      onChange={(e) =>
        setNewProduct({ ...newProduct, name: e.target.value })
      }
      className="rounded-lg border p-3"
    />

    <input
      type="text"
      placeholder="Category"
      value={newProduct.category}
      onChange={(e) =>
        setNewProduct({ ...newProduct, category: e.target.value })
      }
      className="rounded-lg border p-3"
    />

    <input
      type="number"
      placeholder="Price"
      value={newProduct.price}
      onChange={(e) =>
        setNewProduct({ ...newProduct, price: e.target.value })
      }
      className="rounded-lg border p-3"
    />

    <input
      type="number"
      placeholder="Stock"
      value={newProduct.stock}
      onChange={(e) =>
        setNewProduct({ ...newProduct, stock: e.target.value })
      }
      className="rounded-lg border p-3"
    />
  </div>

  <button
  onClick={handleAddProduct}
  className="mt-4 rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700"
>
  {editingId !== null ? "Update Product" : "Save Product"}
</button>
</div>
      <div className="rounded-xl bg-white p-6 shadow-md">
        <input
  type="text"
  placeholder="Search products..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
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
        <th>Action</th>
      </tr>
    </thead>

  <tbody>
        {filteredProducts.map((product) => (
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
      <td className="space-x-2">
  <button
    onClick={() => handleEditProduct(product)}
    className="rounded-lg bg-yellow-500 px-3 py-1 text-white hover:bg-yellow-600"
  >
    Edit
  </button>

  <button
    onClick={() => deleteProduct(product.id)}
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
  );
}

export default Products;
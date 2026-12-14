"use client";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function PosPage() {
  const [medicines, setMedicines] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const response = await fetch(
          `http://localhost:8000/api/medicines?search=${encodeURIComponent(search)}&limit=8`,
        );
        const data = await response.json();

        if (response.ok) {
          setMedicines(data.medicines);
        }
      } catch (error) {
        console.error("Failed to fetch medicines:", error);
      }
    };

    fetchMedicines();
  }, [search]);

  const handleAddToCart = (medicine) => {
    if (medicine.expiryDate && new Date(medicine.expiryDate) < new Date()) {
      toast.error(`${medicine.name} is expired`);
      return;
    }

    const stock = medicine.stockQuantity ?? 0;
    const existing = cart.find((item) => item._id === medicine._id);
    const currentQty = existing ? existing.quantity : 0;

    if (currentQty + 1 > stock) {
      toast.error(`Not enough stock for ${medicine.name}`);
      return;
    }

    if (existing) {
      setCart((prev) =>
        prev.map((item) =>
          item._id === medicine._id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart((prev) => [
        ...prev,
        {
          _id: medicine._id,
          name: medicine.name,
          sellingPrice: medicine.sellingPrice,
          stockQuantity: stock,
          quantity: 1,
        },
      ]);
    }
  };

  const handleChangeQuantity = (id, change) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item._id !== id) return item;

        const newQuantity = item.quantity + change;

        if (newQuantity < 1) return item;

        if (newQuantity > item.stockQuantity) {
          toast.error(`Only ${item.stockQuantity} in stock for ${item.name}`);
          return item;
        }

        return { ...item, quantity: newQuantity };
      }),
    );
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-800">POS</h1>

        <p className="mt-2 text-slate-600">
          Search medicines, add them to the cart and create an invoice.
        </p>
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <input
            type="text"
            placeholder="Search by medicine name, generic name or barcode..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="px-4 py-3">Medicine</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {medicines.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-3 text-slate-500">
                      No medicines found.
                    </td>
                  </tr>
                ) : (
                  medicines.map((medicine) => (
                    <tr key={medicine._id} className="border-b">
                      <td className="px-4 py-3 text-gray-700">
                        {medicine.name}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        ৳ {medicine.sellingPrice}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {medicine.stockQuantity ?? 0}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleAddToCart(medicine)}
                          className="rounded-lg border border-blue-600 px-4 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
                        >
                          Add
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-slate-800">Cart</h2>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="px-4 py-3">Medicine</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {cart.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-3 text-slate-500">
                      Cart is empty.
                    </td>
                  </tr>
                ) : (
                  cart.map((item) => (
                    <tr key={item._id} className="border-b">
                      <td className="px-4 py-3 text-gray-700">{item.name}</td>
                      <td className="px-4 py-3 text-gray-700">
                        ৳ {item.sellingPrice}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleChangeQuantity(item._id, -1)}
                            className="rounded border border-gray-300 px-2 py-0.5 hover:bg-gray-100"
                          >
                            −
                          </button>
                          <span className="w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleChangeQuantity(item._id, 1)}
                            className="rounded border border-gray-300 px-2 py-0.5 hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                      </td>

                      <td className="px-4 py-3 font-medium text-gray-900">
                        ৳ {item.quantity * item.sellingPrice}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleRemoveFromCart(item._id)}
                          className="rounded-lg border border-red-600 px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-50"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-end text-lg font-bold text-slate-800">
            Subtotal: ৳{" "}
            {cart.reduce(
              (sum, item) => sum + item.quantity * item.sellingPrice,
              0,
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

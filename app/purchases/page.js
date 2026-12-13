"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import toast from "react-hot-toast";

export default function PurchasesPage() {
  const [purchases, setPurchases] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [suppliers, setSuppliers] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState("");
  const [selectedMedicine, setSelectedMedicine] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unitPrice, setUnitPrice] = useState("");

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/purchases");
        const data = await response.json();

        if (response.ok) {
          setPurchases(data.purchases);
        }
      } catch (error) {
        console.error("Failed to fetch purchases:", error);
      }
    };

    fetchPurchases();
  }, []);

  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const suppliersResponse = await fetch(
          "http://localhost:8000/api/suppliers",
        );
        const suppliersData = await suppliersResponse.json();

        if (suppliersResponse.ok) {
          setSuppliers(suppliersData.suppliers);
        }

        const medicinesResponse = await fetch(
          "http://localhost:8000/api/medicines?limit=1000",
        );
        const medicinesData = await medicinesResponse.json();

        if (medicinesResponse.ok) {
          setMedicines(medicinesData.medicines);
        }
      } catch (error) {
        console.error("Failed to fetch dropdown data:", error);
      }
    };

    fetchDropdownData();
  }, []);

  const handleSavePurchase = async () => {
    if (!selectedSupplier) {
      toast.error("Please select a supplier");
      return;
    }

    if (!selectedMedicine) {
      toast.error("Please select a medicine");
      return;
    }

    if (!quantity || Number(quantity) < 1) {
      toast.error("Quantity must be at least 1");
      return;
    }

    if (unitPrice === "" || Number(unitPrice) < 0) {
      toast.error("Please enter a valid unit price");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/purchases", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          supplier: selectedSupplier,
          medicine: selectedMedicine,
          quantity: Number(quantity),
          unitPrice: Number(unitPrice),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Failed to save purchase");
        return;
      }

      toast.success("Purchase saved and stock updated");

      const listResponse = await fetch("http://localhost:8000/api/purchases");
      const listData = await listResponse.json();

      if (listResponse.ok) {
        setPurchases(listData.purchases);
      }

      setSelectedSupplier("");
      setSelectedMedicine("");
      setQuantity("");
      setUnitPrice("");
      setShowForm(false);
    } catch (error) {
      console.error("Failed to save purchase:", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Purchases</h1>

            <p className="mt-2 text-slate-600">
              Manage your medicine purchases from suppliers.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
          >
            + Add Purchase
          </button>
        </div>
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Supplier</th>
                  <th className="px-4 py-3">Medicine</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3">Unit Price</th>
                  <th className="px-4 py-3">Total</th>
                </tr>
              </thead>

              <tbody>
                {purchases.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-3 text-slate-500">
                      No purchases found.
                    </td>
                  </tr>
                ) : (
                  purchases.map((purchase) => (
                    <tr key={purchase._id} className="border-b">
                      <td className="px-4 py-3 text-gray-700">
                        {new Date(purchase.purchaseDate).toLocaleDateString(
                          "en-GB",
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {purchase.supplier?.name || "N/A"}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {purchase.medicine?.name || "N/A"}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {purchase.quantity}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        ৳ {purchase.unitPrice}
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900">
                        ৳ {purchase.totalAmount}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b px-6 py-4">
                <h2 className="text-xl font-bold text-gray-900">
                  Add Purchase
                </h2>

                <button
                  onClick={() => setShowForm(false)}
                  className="rounded-lg px-3 py-1 text-2xl text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 px-6 py-5">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Supplier *
                  </label>
                  <select
                    value={selectedSupplier}
                    onChange={(e) => setSelectedSupplier(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">Select supplier</option>
                    {suppliers.map((supplier) => (
                      <option key={supplier._id} value={supplier._id}>
                        {supplier.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Medicine *
                  </label>
                  <select
                    value={selectedMedicine}
                    onChange={(e) => setSelectedMedicine(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">Select medicine</option>
                    {medicines.map((medicine) => (
                      <option key={medicine._id} value={medicine._id}>
                        {medicine.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 100"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Unit Price *
                  </label>
                  <input
                    type="number"
                    min="0"
                    placeholder="e.g. 1.50"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t bg-gray-50 px-6 py-4">
                <button
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSavePurchase}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Save Purchase
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

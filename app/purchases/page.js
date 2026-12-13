"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

export default function PurchasesPage() {
  const [purchases, setPurchases] = useState([]);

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

  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-800">Purchases</h1>

        <p className="mt-2 text-slate-600">
          Manage your medicine purchases from suppliers.
        </p>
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
      </section>
    </main>
  );
}

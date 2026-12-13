"use client";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";

export default function SalesPage() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    const fetchSales = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/sales");
        const data = await response.json();

        if (response.ok) {
          setSales(data.sales);
        }
      } catch (error) {
        console.error("Failed to fetch sales:", error);
      }
    };

    fetchSales();
  }, []);

  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-800">Sales</h1>

        <p className="mt-2 text-slate-600">
          Sell medicines and track your sales.
        </p>
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Medicine</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3">Unit Price</th>
                  <th className="px-4 py-3">Total</th>
                </tr>
              </thead>

              <tbody>
                {sales.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-3 text-slate-500">
                      No sales found.
                    </td>
                  </tr>
                ) : (
                  sales.map((sale) => (
                    <tr key={sale._id} className="border-b">
                      <td className="px-4 py-3 text-gray-700">
                        {new Date(sale.saleDate).toLocaleDateString("en-GB")}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {sale.medicine?.name || "N/A"}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {sale.quantity}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        ৳ {sale.unitPrice}
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900">
                        ৳ {sale.totalAmount}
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

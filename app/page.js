"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  const [lowStockCount, setLowStockCount] = useState(0);
  const [totalMedicines, setTotalMedicines] = useState(0);
  const [lowStockList, setLowStockList] = useState([]);
  const [expiringSoonCount, setExpiringSoonCount] = useState(0);
  const [expiredCount, setExpiredCount] = useState(0);
  // const [page, setPage] = useState(1);
  // const [totalPages, setTotalPages] = useState(1);
  const [todayPurchase, setTodayPurchase] = useState(0);
  const [todaySales, setTodaySales] = useState(0);
  const [recentSales, setRecentSales] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const statsResponse = await fetch(
          "http://localhost:8000/api/medicines/stats",
        );
        const stats = await statsResponse.json();

        if (statsResponse.ok) {
          setTotalMedicines(stats.totalMedicines);
          setLowStockCount(stats.lowStockCount);
          setExpiringSoonCount(stats.expiringSoonCount);
          setExpiredCount(stats.expiredCount);
          setTodayPurchase(stats.todayPurchase);
          setTodaySales(stats.todaySales);
        }

        const listResponse = await fetch(
          "http://localhost:8000/api/medicines/low-stock",
        );
        const listData = await listResponse.json();

        if (listResponse.ok) {
          setLowStockList(listData.medicines);
        }

        const recentSalesResponse = await fetch(
          "http://localhost:8000/api/sales/recent",
        );
        const recentSalesData = await recentSalesResponse.json();

        if (recentSalesResponse.ok) {
          setRecentSales(recentSalesData.sales);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>

        <p className="mt-2 text-slate-600">
          Welcome to your pharmacy dashboard.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Total Medicines</p>

            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {totalMedicines}
            </h2>
          </div>
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Today Sales</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              ৳ {todaySales}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Today Purchase</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              ৳ {todayPurchase}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Low Stock Medicines</p>
            <h2 className="mt-2 text-3xl font-bold text-red-600">
              {lowStockCount}
            </h2>
          </div>
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Expiring Soon (30 days)</p>
            <h2 className="mt-2 text-3xl font-bold text-orange-500">
              {expiringSoonCount}
            </h2>
          </div>
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Expired Medicines</p>
            <h2 className="mt-2 text-3xl font-bold text-red-700">
              {expiredCount}
            </h2>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-slate-800">
            Low Stock Medicines
          </h2>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="px-4 py-3">Medicine</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Reorder Level</th>
                </tr>
              </thead>

              <tbody>
                {lowStockList.map((medicine) => (
                  <tr key={medicine._id} className="border-b">
                    <td className="px-4 py-3 text-gray-700">{medicine.name}</td>
                    <td className="px-4 py-3 text-red-600">
                      {medicine.stockQuantity ?? 0}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {medicine.reorderLevel ?? 10}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-slate-800">Recent Sales</h2>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Medicine</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3">Total</th>
                </tr>
              </thead>

              <tbody>
                {recentSales.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-3 text-slate-500">
                      No sales yet.
                    </td>
                  </tr>
                ) : (
                  recentSales.map((sale) => (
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

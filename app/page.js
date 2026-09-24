import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>

        <p className="mt-2 text-slate-600">
          Welcome to your pharmacy dashboard.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Today Sales</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">৳ 0</h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Today Purchase</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">৳ 0</h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Low Stock Medicines</p>

            <h2 className="mt-2 text-3xl font-bold text-red-600">0</h2>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-slate-800">Recent Sales</h2>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="px-4 py-3">Invoice</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="px-4 py-3">INV-001</td>
                  <td className="px-4 py-3">Walk-in Customer</td>
                  <td className="px-4 py-3">৳ 500</td>
                  <td className="px-4 py-3 text-green-600">Paid</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

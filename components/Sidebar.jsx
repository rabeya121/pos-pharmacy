export default function Sidebar() {
  return (
    <aside className="min-h-screen w-64 bg-slate-900 p-5 text-white">
      <h2 className="mb-8 text-2xl font-bold">
        Pharmacy POS
      </h2>

      <nav className="space-y-2">
        <p className="rounded-lg bg-slate-800 px-4 py-3">
          Dashboard
        </p>

        <p className="rounded-lg px-4 py-3 hover:bg-slate-800">
          Medicines
        </p>

        <p className="rounded-lg px-4 py-3 hover:bg-slate-800">
          Inventory
        </p>

        <p className="rounded-lg px-4 py-3 hover:bg-slate-800">
          Sales
        </p>

        <p className="rounded-lg px-4 py-3 hover:bg-slate-800">
          Purchases
        </p>

        <p className="rounded-lg px-4 py-3 hover:bg-slate-800">
          Customers
        </p>

        <p className="rounded-lg px-4 py-3 hover:bg-slate-800">
          Suppliers
        </p>

        <p className="rounded-lg px-4 py-3 hover:bg-slate-800">
          Reports
        </p>

        <p className="rounded-lg px-4 py-3 hover:bg-slate-800">
          Settings
        </p>
      </nav>
    </aside>
  );
}
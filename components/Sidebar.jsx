import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="min-h-screen w-64 bg-slate-900 p-5 text-white">
      <h2 className="mb-8 text-2xl font-bold">Pharmacy POS</h2>

      <nav className="space-y-2">
        <Link
          href="/"
          className="block rounded-lg px-4 py-3 hover:bg-slate-800"
        >
          Dashboard
        </Link>

        <Link
          href="/medicines"
          className="block rounded-lg px-4 py-3 hover:bg-slate-800"
        >
          Medicines
        </Link>

        <Link
          href="/inventory"
          className="block rounded-lg px-4 py-3 hover:bg-slate-800"
        >
          Inventory
        </Link>
        <Link
          href="/pos"
          className="block rounded-lg px-4 py-3 hover:bg-slate-800"
        >
          POS
        </Link>

        <Link
          href="/sales"
          className="block rounded-lg px-4 py-3 hover:bg-slate-800"
        >
          Sales
        </Link>

        <Link
          href="/purchases"
          className="block rounded-lg px-4 py-3 hover:bg-slate-800"
        >
          Purchases
        </Link>

        <Link
          href="/customers"
          className="block rounded-lg px-4 py-3 hover:bg-slate-800"
        >
          Customers
        </Link>

        <Link
          href="/suppliers"
          className="block rounded-lg px-4 py-3 hover:bg-slate-800"
        >
          Suppliers
        </Link>

        <Link
          href="/reports"
          className="block rounded-lg px-4 py-3 hover:bg-slate-800"
        >
          Reports
        </Link>

        <Link
          href="/settings"
          className="block rounded-lg px-4 py-3 hover:bg-slate-800"
        >
          Settings
        </Link>
      </nav>
    </aside>
  );
}

import Sidebar from "@/components/Sidebar";

export default function SuppliersPage() {
  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-800">Suppliers</h1>

        <p className="mt-2 text-slate-600">Manage your medicine suppliers.</p>
      </section>
    </main>
  );
}
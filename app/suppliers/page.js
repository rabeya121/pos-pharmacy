"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/Sidebar";
import toast from "react-hot-toast";

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [supplierName, setSupplierName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [editingSupplierId, setEditingSupplierId] = useState(null);

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/suppliers");
        const data = await response.json();

        if (response.ok) {
          setSuppliers(data.suppliers);
        }
      } catch (error) {
        console.error("Failed to fetch suppliers:", error);
      }
    };

    fetchSuppliers();
  }, []);

  const handleSaveSupplier = async () => {
    if (!supplierName.trim()) {
      toast.error("Supplier name is required");
      return;
    }

    if (!phone.trim()) {
      toast.error("Phone is required");
      return;
    }

    try {
      const response = await fetch(
        editingSupplierId
          ? `http://localhost:8000/api/suppliers/${editingSupplierId}`
          : "http://localhost:8000/api/suppliers",
        {
          method: editingSupplierId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: supplierName,
            contactPerson: contactPerson,
            phone: phone,
            email: email,
            address: address,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Failed to create supplier");
        return;
      }

      if (editingSupplierId) {
        setSuppliers((prev) =>
          prev.map((supplier) =>
            supplier._id === editingSupplierId ? data : supplier,
          ),
        );
        toast.success("Supplier updated successfully");
      } else {
        setSuppliers((prev) => [data, ...prev]);
        toast.success("Supplier added successfully");
      }

      setEditingSupplierId(null);
      setSupplierName("");
      setContactPerson("");
      setPhone("");
      setEmail("");
      setAddress("");
      setShowForm(false);
    } catch (error) {
      console.error("Failed to save supplier:", error);
      toast.error("Something went wrong");
    }
  };

  const handleDeleteSupplier = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this supplier?",
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:8000/api/suppliers/${id}`,
        {
          method: "DELETE",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Failed to delete supplier");
        return;
      }

      setSuppliers((prev) => prev.filter((supplier) => supplier._id !== id));
      toast.success("Supplier deleted successfully");
    } catch (error) {
      console.error("Failed to delete supplier:", error);
      toast.error("Something went wrong while deleting supplier");
    }
  };

  const handleEditSupplier = (supplier) => {
    setEditingSupplierId(supplier._id);
    setSupplierName(supplier.name || "");
    setContactPerson(supplier.contactPerson || "");
    setPhone(supplier.phone || "");
    setEmail(supplier.email || "");
    setAddress(supplier.address || "");
    setShowForm(true);
  };

  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Suppliers</h1>

            <p className="mt-2 text-slate-600">
              Manage your medicine suppliers.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingSupplierId(null);
              setSupplierName("");
              setContactPerson("");
              setPhone("");
              setEmail("");
              setAddress("");
              setShowForm(true);
            }}
            className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
          >
            + Add Supplier
          </button>
        </div>
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Contact Person</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {suppliers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-3 text-slate-500">
                      No suppliers found.
                    </td>
                  </tr>
                ) : (
                  suppliers.map((supplier) => (
                    <tr key={supplier._id} className="border-b">
                      <td className="px-4 py-3 text-gray-700">
                        {supplier.name}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {supplier.contactPerson || "N/A"}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {supplier.phone}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {supplier.email || "N/A"}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {supplier.address || "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditSupplier(supplier)}
                            className="rounded-lg border border-blue-600 px-4 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDeleteSupplier(supplier._id)}
                            className="rounded-lg border border-red-600 px-4 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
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
                  {editingSupplierId ? "Edit Supplier" : "Add Supplier"}
                </h2>

                <button
                  onClick={() => {
                    setShowForm(false);
                    setEditingSupplierId(null);
                  }}
                  className="rounded-lg px-3 py-1 text-2xl text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 px-6 py-5">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Supplier Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Beximco Distributors"
                    value={supplierName}
                    onChange={(e) => setSupplierName(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Contact Person
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mr. Rahim"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Phone *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 01712345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. supplier@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Address
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mirpur, Dhaka"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t bg-gray-50 px-6 py-4">
                <button
                  onClick={() => {
                    setShowForm(false);
                    setEditingSupplierId(null);
                  }}
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveSupplier}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  {editingSupplierId ? "Update Supplier" : "Save Supplier"}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

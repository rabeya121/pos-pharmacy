"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Sidebar from "@/components/Sidebar";

export default function MedicinesPage() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [medicineName, setMedicineName] = useState("");
  const [genericName, setGenericName] = useState("");
  const [strength, setStrength] = useState("");
  const [dosageForm, setDosageForm] = useState("");
  const [category, setCategory] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [barcode, setBarcode] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [editingMedicineId, setEditingMedicineId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [stockQuantity, setStockQuantity] = useState("");
  const [reorderLevel, setReorderLevel] = useState("10");
  const [expiryDate, setExpiryDate] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const handleEditMedicine = (medicine) => {
    setEditingMedicineId(medicine._id);
    setMedicineName(medicine.name || "");
    setGenericName(medicine.genericName || "");
    setStrength(medicine.strength || "");
    setDosageForm(medicine.dosageForm || "");
    setCategory(medicine.category || "");
    setManufacturer(medicine.manufacturer || "");
    setBarcode(medicine.barcode || "");
    setPurchasePrice(medicine.purchasePrice ?? "");
    setSellingPrice(medicine.sellingPrice ?? "");
    setStockQuantity(medicine.stockQuantity ?? 0);
    setReorderLevel(medicine.reorderLevel ?? 10);
    setExpiryDate(medicine.expiryDate ? medicine.expiryDate.slice(0, 10) : "");

    toast("Medicine loaded for editing");
    setShowForm(true);
  };

  const handleSaveMedicine = async () => {
    if (!medicineName.trim()) {
      toast.error("Medicine name is required");
      return;
    }

    if (!genericName.trim()) {
      toast.error("Generic name is required");
      return;
    }
    if (!strength.trim()) {
      toast.error("Strength is required");
      return;
    }

    if (!dosageForm.trim()) {
      toast.error("Dosage form is required");
      return;
    }

    if (!category.trim()) {
      toast.error("Category is required");
      return;
    }

    if (!manufacturer.trim()) {
      toast.error("Manufacturer is required");
      return;
    }

    if (!barcode.trim()) {
      toast.error("Barcode is required");
      return;
    }

    if (!purchasePrice) {
      toast.error("Purchase price is required");
      return;
    }

    if (!sellingPrice) {
      toast.error("Selling price is required");
      return;
    }

    if (Number(purchasePrice) <= 0) {
      toast.error("Purchase price must be greater than 0");
      return;
    }

    if (Number(sellingPrice) <= 0) {
      toast.error("Selling price must be greater than 0");
      return;
    }

    if (Number(sellingPrice) < Number(purchasePrice)) {
      toast.error("Selling price cannot be less than purchase price");
      return;
    }

    try {
      const response = await fetch(
        editingMedicineId
          ? `http://localhost:8000/api/medicines/${editingMedicineId}`
          : "http://localhost:8000/api/medicines",
        {
          method: editingMedicineId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: medicineName,
            genericName: genericName,
            strength: strength,
            dosageForm: dosageForm,
            category: category,
            manufacturer: manufacturer,
            barcode: barcode,
            purchasePrice: Number(purchasePrice),
            sellingPrice: Number(sellingPrice),
            stockQuantity: Number(stockQuantity),
            reorderLevel: Number(reorderLevel),
            expiryDate: expiryDate || null,
          }),
        },
      );

      const data = await response.json();

      console.log("Update response:", response.status);
      console.log("Updated medicine data:", data);
      console.log("API Error:", data);

      if (!response.ok) {
        toast.error(data.message || "Failed to create medicine");
        return;
      }

      toast.success(
        editingMedicineId
          ? "Medicine updated successfully"
          : "Medicine added successfully",
      );

      setShowForm(false);
      setEditingMedicineId(null);
      setSearch("");
      setRefreshKey((prev) => prev + 1);
    } catch (error) {
      console.error("Failed to save medicine:", error);
      toast.error("Something went wrong");
    }
  };

  const handleDeleteMedicine = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this medicine?",
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:8000/api/medicines/${id}`,
        {
          method: "DELETE",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Failed to delete medicine");
        return;
      }

      toast.success(data.message || "Medicine deleted successfully");

      setRefreshKey((prev) => prev + 1);
    } catch (error) {
      console.error("Delete medicine error:", error);
      toast.error("Something went wrong while deleting medicine");
    }
  };

  useEffect(() => {
    setLoading(true);

    fetch(
      `http://localhost:8000/api/medicines?search=${encodeURIComponent(search)}&page=${page}&limit=10`,
    )
      .then((res) => res.json())
      .then((data) => {
        setMedicines(data.medicines);
        setTotalPages(data.pagination.totalPages);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch medicines:", error);
        setLoading(false);
      });
  }, [search, refreshKey, page]);

  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Medicines</h1>
            <p className="mt-1 text-gray-500">Manage your pharmacy medicines</p>
          </div>

          <button
            onClick={() => {
              setEditingMedicineId(null);
              setShowForm(true);
              setExpiryDate("");
            }}
            className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
          >
            + Add Medicine
          </button>
        </div>
        <div className="mt-6">
          <input
            type="text"
            placeholder="Search by medicine name, generic name or barcode..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          {loading ? (
            <p>Loading medicines...</p>
          ) : (
            <div>
              {medicines.map((medicine) => (
                <div
                  key={medicine._id}
                  className="border-b py-4 last:border-b-0"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                      {medicine.name}
                    </h2>

                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEditMedicine(medicine)}
                        className="rounded-lg border border-blue-600 px-4 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDeleteMedicine(medicine._id)}
                        className="rounded-lg border border-red-600 px-4 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500">
                    {medicine.genericName}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-5">
                    <div>
                      <p className="text-xs font-semibold uppercase text-gray-500">
                        Category
                      </p>
                      <p className="mt-1 font-medium text-gray-900">
                        {medicine.category || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase text-gray-500">
                        Manufacturer
                      </p>
                      <p className="mt-1 font-medium text-gray-900">
                        {medicine.manufacturer || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase text-gray-500">
                        Purchase
                      </p>
                      <p className="mt-1 font-medium text-gray-900">
                        ৳ {medicine.purchasePrice ?? "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase text-gray-500">
                        Selling
                      </p>
                      <p className="mt-1 font-medium text-gray-900">
                        ৳ {medicine.sellingPrice ?? "N/A"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase text-gray-500">
                      Stock Quantity
                    </p>
                    <p className="mt-1 font-medium text-gray-900">
                      {medicine.stockQuantity ?? 0} pcs
                    </p>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs font-semibold uppercase text-gray-500">
                      Expiry Date
                    </p>
                    <p className="mt-1 font-medium text-gray-900">
                      {medicine.expiryDate
                        ? new Date(medicine.expiryDate).toLocaleDateString(
                            "en-GB",
                          )
                        : "N/A"}
                    </p>
                    {medicine.expiryDate &&
                      (new Date(medicine.expiryDate) < new Date() ? (
                        <span className="mt-1 inline-block rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
                          Expired
                        </span>
                      ) : new Date(medicine.expiryDate) <=
                        new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) ? (
                        <span className="mt-1 inline-block rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-700">
                          Expiring Soon
                        </span>
                      ) : null)}
                  </div>
                  <div className="mt-3">
                    <p className="text-xs font-semibold uppercase text-gray-500">
                      Stock Status
                    </p>

                    {(medicine.stockQuantity ?? 0) <=
                    (medicine.reorderLevel ?? 10) ? (
                      <span className="mt-1 inline-block rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
                        Low Stock
                      </span>
                    ) : (
                      <span className="mt-1 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                        In Stock
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-gray-500">
                    Barcode: {medicine.barcode || "N/A"}
                  </p>
                </div>
              ))}
              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={() => setPage((prev) => prev - 1)}
                  disabled={page === 1}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>

                <p className="text-sm text-gray-600">
                  Page {page} of {totalPages}
                </p>

                <button
                  onClick={() => setPage((prev) => prev + 1)}
                  disabled={page === totalPages}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between border-b px-6 py-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {editingMedicineId ? "Edit Medicine" : "Add Medicine"}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Add medicine details to your inventory
                  </p>
                </div>

                <button
                  onClick={() => setShowForm(false)}
                  className="rounded-lg px-3 py-1 text-2xl text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                >
                  ×
                </button>
              </div>

              {/* Form Body */}
              <div className="overflow-y-auto px-6 py-5">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Medicine Name */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Medicine Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Napa"
                      value={medicineName}
                      onChange={(e) => setMedicineName(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Generic Name */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Generic Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Paracetamol"
                      value={genericName}
                      onChange={(e) => setGenericName(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Strength */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Strength *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 500 mg"
                      value={strength}
                      onChange={(e) => setStrength(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Dosage Form */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Dosage Form *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Tablet"
                      value={dosageForm}
                      onChange={(e) => setDosageForm(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Category *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Painkiller"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Manufacturer */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Manufacturer *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Beximco Pharmaceuticals"
                      value={manufacturer}
                      onChange={(e) => setManufacturer(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Barcode */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Barcode *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter barcode"
                      value={barcode}
                      onChange={(e) => setBarcode(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Purchase Price */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Purchase Price *
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 1.50"
                      value={purchasePrice}
                      onChange={(e) => setPurchasePrice(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Selling Price */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Selling Price *
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 2.00"
                      value={sellingPrice}
                      onChange={(e) => setSellingPrice(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Stock Quantity *
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={stockQuantity}
                      onChange={(e) => setStockQuantity(e.target.value)}
                      placeholder="Enter stock quantity"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  {/* Reorder Level */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Reorder Level
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={reorderLevel}
                      onChange={(e) => setReorderLevel(e.target.value)}
                      placeholder="e.g. 10"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  {/* Expiry Date */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Expiry Date
                    </label>
                    <input
                      type="date"
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end gap-3 border-t bg-gray-50 px-6 py-4">
                <button
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSaveMedicine}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  {editingMedicineId ? "Update Medicine" : "Save Medicine"}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

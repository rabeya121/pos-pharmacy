"use client";

import { useEffect, useState } from "react";

export default function MedicinesPage() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoading(true);

    fetch(
      `http://localhost:8000/api/medicines?search=${encodeURIComponent(search)}`,
    )
      .then((res) => res.json())
      .then((data) => {
        setMedicines(data.medicines);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch medicines:", error);
        setLoading(false);
      });
  }, [search]);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Medicines</h1>
          <p className="mt-1 text-gray-500">Manage your pharmacy medicines</p>
        </div>

        <button className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700">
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
              <div key={medicine._id} className="border-b py-4 last:border-b-0">
                <h2 className="text-lg font-semibold text-gray-900">
                  {medicine.name}
                </h2>

                <p className="text-sm text-gray-500">{medicine.genericName}</p>
                <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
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

                <p className="mt-2 text-sm text-gray-500">
                  Barcode: {medicine.barcode || "N/A"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

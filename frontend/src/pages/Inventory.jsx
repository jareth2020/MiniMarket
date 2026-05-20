import { useMemo, useState } from "react";

const seededItems = [
  {
    id: 101,
    sku: "SKU-1001",
    name: "Cafe molido premium",
    category: "Despensa",
    location: "A1",
    stock: 28,
    minStock: 10,
    status: "Activo",
    lastUpdate: "2026-05-18"
  },
  {
    id: 102,
    sku: "SKU-1024",
    name: "Cereal integral",
    category: "Despensa",
    location: "A3",
    stock: 6,
    minStock: 12,
    status: "Bajo",
    lastUpdate: "2026-05-19"
  },
  {
    id: 103,
    sku: "SKU-1120",
    name: "Agua mineral",
    category: "Bebidas",
    location: "B2",
    stock: 44,
    minStock: 15,
    status: "Activo",
    lastUpdate: "2026-05-17"
  },
  {
    id: 104,
    sku: "SKU-1202",
    name: "Leche deslactosada",
    category: "Lacteos",
    location: "C1",
    stock: 9,
    minStock: 12,
    status: "Bajo",
    lastUpdate: "2026-05-18"
  },
  {
    id: 105,
    sku: "SKU-1298",
    name: "Queso gouda",
    category: "Lacteos",
    location: "C3",
    stock: 18,
    minStock: 8,
    status: "Activo",
    lastUpdate: "2026-05-16"
  },
  {
    id: 106,
    sku: "SKU-1305",
    name: "Pan artesanal",
    category: "Panaderia",
    location: "D1",
    stock: 22,
    minStock: 6,
    status: "Activo",
    lastUpdate: "2026-05-19"
  },
  {
    id: 107,
    sku: "SKU-1409",
    name: "Detergente liquido",
    category: "Limpieza",
    location: "E2",
    stock: 5,
    minStock: 10,
    status: "Bajo",
    lastUpdate: "2026-05-17"
  },
  {
    id: 108,
    sku: "SKU-1490",
    name: "Shampoo herbal",
    category: "Cuidado personal",
    location: "E4",
    stock: 16,
    minStock: 10,
    status: "Activo",
    lastUpdate: "2026-05-18"
  },
  {
    id: 109,
    sku: "SKU-1555",
    name: "Atun en agua",
    category: "Despensa",
    location: "A4",
    stock: 12,
    minStock: 12,
    status: "Bajo",
    lastUpdate: "2026-05-20"
  },
  {
    id: 110,
    sku: "SKU-1612",
    name: "Jugo naranja",
    category: "Bebidas",
    location: "B1",
    stock: 30,
    minStock: 10,
    status: "Activo",
    lastUpdate: "2026-05-15"
  }
];

const statusOptions = [
  { value: "all", label: "Todos" },
  { value: "Activo", label: "Activos" },
  { value: "Bajo", label: "Bajo stock" }
];

export default function Inventory() {
  const [items] = useState(seededItems);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [sortMode, setSortMode] = useState("stock-desc");

  const categories = useMemo(() => {
    const unique = new Set(items.map((item) => item.category));
    return ["all", ...Array.from(unique)];
  }, [items]);

  const locations = useMemo(() => {
    const unique = new Set(items.map((item) => item.location));
    return ["all", ...Array.from(unique)];
  }, [items]);

  const filteredItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    let result = items;

    if (categoryFilter !== "all") {
      result = result.filter((item) => item.category === categoryFilter);
    }

    if (statusFilter !== "all") {
      result = result.filter((item) => item.status === statusFilter);
    }

    if (locationFilter !== "all") {
      result = result.filter((item) => item.location === locationFilter);
    }

    if (query) {
      result = result.filter((item) =>
        `${item.sku} ${item.name}`.toLowerCase().includes(query)
      );
    }

    if (sortMode === "stock-asc") {
      result = [...result].sort((a, b) => a.stock - b.stock);
    } else if (sortMode === "stock-desc") {
      result = [...result].sort((a, b) => b.stock - a.stock);
    } else if (sortMode === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [items, searchTerm, categoryFilter, statusFilter, locationFilter, sortMode]);

  const totals = useMemo(() => {
    const lowStock = items.filter((item) => item.stock <= item.minStock).length;
    return {
      total: items.length,
      lowStock
    };
  }, [items]);

  return (
    <div className="space-y-6">
      <div className="card-surface rounded-2xl p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Inventario</div>
            <h2 className="mt-1 font-display text-xl text-slate-900">Inventario inteligente</h2>
            <p className="mt-2 text-sm text-slate-500">
              {totals.total} articulos activos, {totals.lowStock} en alerta de reposicion.
            </p>
          </div>
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
            <div className="flex w-full max-w-md items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500 shadow-sm">
              <span className="text-xs uppercase tracking-[0.3em]">Buscar</span>
              <input
                className="flex-1 bg-transparent text-sm text-slate-700 outline-none"
                placeholder="SKU o producto"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "all" ? "Todas" : category}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600"
              >
                {statusOptions.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
              <select
                value={locationFilter}
                onChange={(event) => setLocationFilter(event.target.value)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600"
              >
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location === "all" ? "Ubicacion" : location}
                  </option>
                ))}
              </select>
              <select
                value={sortMode}
                onChange={(event) => setSortMode(event.target.value)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600"
              >
                <option value="stock-desc">Stock alto</option>
                <option value="stock-asc">Stock bajo</option>
                <option value="name">Nombre</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="card-surface rounded-2xl p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-500">Productos en stock</div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
              Activos
            </span>
            <span className="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-700">
              Bajo stock
            </span>
          </div>
        </div>
        <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-400">
              <tr>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Producto</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Ubicacion</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Minimo</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3">Actualizado</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.length === 0 ? (
                <tr className="border-t border-slate-200/70">
                  <td className="px-4 py-6 text-sm text-slate-500" colSpan={8}>
                    No hay productos para mostrar.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id} className="border-t border-slate-200/70">
                    <td className="px-4 py-3 font-semibold text-slate-700">{item.sku}</td>
                    <td className="px-4 py-3">{item.name}</td>
                    <td className="px-4 py-3">{item.category}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        {item.location}
                      </span>
                    </td>
                    <td className="px-4 py-3">{item.stock}</td>
                    <td className="px-4 py-3">{item.minStock}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.stock <= item.minStock
                            ? "bg-amber-50 text-amber-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {item.stock <= item.minStock ? "Bajo" : "Normal"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400">{item.lastUpdate}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

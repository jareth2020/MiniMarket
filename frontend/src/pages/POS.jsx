import { useMemo, useState } from "react";

const buildProductImage = (label, color, accent) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${color}" />
          <stop offset="100%" stop-color="#ffffff" />
        </linearGradient>
      </defs>
      <rect width="160" height="160" rx="32" fill="url(#bg)" />
      <circle cx="120" cy="40" r="26" fill="${accent}" opacity="0.22" />
      <circle cx="40" cy="120" r="30" fill="${accent}" opacity="0.2" />
      <rect x="38" y="52" width="84" height="56" rx="18" fill="${accent}" opacity="0.18" />
      <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="20" fill="${accent}" font-weight="600">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const products = [
  {
    id: 12488,
    name: "Pan de campo",
    price: "MXN100",
    image: buildProductImage("PAN", "#f8edd6", "#b47b3a")
  },
  {
    id: 12488,
    name: "Agua embotellada",
    price: "MXN300",
    image: buildProductImage("AGUA", "#e0f2fe", "#0ea5e9")
  },
  {
    id: 12488,
    name: "Aceitunas",
    price: "MXN300",
    image: buildProductImage("ACE", "#e7f6d5", "#3f6212")
  },
  {
    id: 12488,
    name: "Botella de aceite",
    price: "MXN300",
    image: buildProductImage("OIL", "#fff7ed", "#ea580c")
  },
  {
    id: 12488,
    name: "Mayonesa",
    price: "MXN300",
    image: buildProductImage("MAY", "#fef9c3", "#ca8a04")
  },
  {
    id: 12488,
    name: "Lata de atun",
    price: "MXN300",
    image: buildProductImage("ATN", "#e0f2fe", "#2563eb")
  },
  {
    id: 12488,
    name: "Adorno de cristal rosa",
    price: "MXN300",
    image: buildProductImage("CRL", "#ffe4e6", "#e11d48")
  },
  {
    id: 12488,
    name: "Harina",
    price: "MXN300",
    image: buildProductImage("HAR", "#f8fafc", "#64748b")
  },
  {
    id: 12488,
    name: "Cereal integral",
    price: "MXN300",
    image: buildProductImage("CER", "#ecfccb", "#4d7c0f")
  }
];

const categories = ["A", "B", "C", "D"];

export default function POS() {
  const [searchTerm, setSearchTerm] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const query = appliedQuery.trim().toLowerCase();
    if (!query) {
      return products;
    }

    return products.filter((product) =>
      `${product.name} ${product.id} ${product.price}`.toLowerCase().includes(query)
    );
  }, [appliedQuery]);

  const applySearch = () => {
    setAppliedQuery(searchTerm);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[2.3fr_1fr]">
      <section className="card-surface rounded-2xl p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white">
              <span className="text-xs font-semibold">V</span>
            </span>
            <span>Vendor</span>
          </div>
          <div className="flex flex-1 flex-col gap-3 lg:flex-row lg:items-center lg:justify-end">
            <div className="flex w-full max-w-xl items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500 shadow-sm">
              <span className="text-xs uppercase tracking-[0.3em]">Buscar</span>
              <input
                className="flex-1 bg-transparent text-sm text-slate-700 outline-none"
                placeholder="Buscar productos"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    applySearch();
                  }
                }}
              />
              <button
                type="button"
                onClick={applySearch}
                className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg"
              >
                Buscar
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[64px_1fr]">
          <div className="flex flex-col items-center gap-3">
            {categories.map((label, index) => (
              <button
                key={label}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold shadow-sm ${
                  index === 0 ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                {label}
              </button>
            ))}
            <button className="mt-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg">
              <span className="text-sm">+</span>
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <div
                key={`${product.name}-${index}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between text-xs text-emerald-500">
                  <span>{product.id}</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                    ★
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 rounded-2xl object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 text-center text-xs text-slate-400">Inv. 322</div>
                <div className="mt-1 text-center text-sm font-semibold text-slate-700">
                  {product.name}
                </div>
                <div className="mt-1 text-center text-xs text-slate-500">{product.price}</div>
              </div>
            ))}
            {filteredProducts.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
                No se encontraron productos con "{appliedQuery.trim()}".
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <aside className="card-surface rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg text-slate-900">Ticket de venta</h3>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span className="text-xs">Lista de precio</span>
          </div>
        </div>

        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Lista de precio</div>
            <div className="mt-2 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2">
              <span>General</span>
              <span className="text-slate-400">▾</span>
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Numeracion</div>
            <div className="mt-2 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2">
              <span>Ticket Principal</span>
              <span className="text-slate-400">▾</span>
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Cliente</div>
            <div className="mt-2 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2">
              <span>Publico en General (XAXX010101000)</span>
              <button className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Nuevo
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 text-center text-sm text-slate-400">
          <div className="h-10 w-10 rounded-xl bg-slate-100"></div>
          <div className="mt-3">Selecciona al menos un producto</div>
          <div>para crear tu ticket</div>
        </div>

        <div className="mt-6 space-y-3 text-sm text-slate-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>$ 120.00</span>
          </div>
          <div className="flex justify-between">
            <span>Impuestos</span>
            <span>$ 9.60</span>
          </div>
          <div className="flex justify-between">
            <span>Descuentos</span>
            <span>$ 4.00</span>
          </div>
          <div className="flex justify-between text-base font-semibold text-slate-900">
            <span>Total</span>
            <span>$ 125.60</span>
          </div>
          <div className="flex gap-3 pt-4">
            <button className="flex-1 rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-600">
              Cancelar
            </button>
            <button className="flex-1 rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-white shadow-lg">
              Vender
            </button>
          </div>
          <div className="text-xs text-slate-400">0 productos</div>
        </div>
      </aside>
    </div>
  );
}

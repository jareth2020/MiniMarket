import { useEffect, useState } from "react";
import { apiRequest, apiRequestBlob } from "../api/client.js";

const defaultOptions = {
  branches: ["Central"],
  registers: ["Caja 1"],
  statuses: ["Autorizado", "Devuelto", "Cancelado"],
  categories: ["Abarrotes", "Bebidas"],
  metrics: ["Ventas por categoria"],
  formats: ["pdf", "excel", "word"],
  deliveries: ["Descarga directa"],
  schedules: ["Enviar cada semana"],
  quickReports: ["Ventas diarias", "Cierre por caja", "Inventario critico"],
  comparisons: ["Semana vs semana", "Mes actual vs anterior", "Sucursal vs sucursal"],
  includeData: ["Ventas netas", "Tickets promedio", "Conversion por hora"]
};

export default function Reports() {
  const [options, setOptions] = useState(defaultOptions);
  const [templates, setTemplates] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");
  const [templateName, setTemplateName] = useState("");
  const [config, setConfig] = useState({
    startDate: "",
    endDate: "",
    branch: defaultOptions.branches[0],
    register: "Todos",
    status: "",
    category: defaultOptions.categories[0],
    metric: defaultOptions.metrics[0],
    metrics: ["Margen", "Impuestos"],
    format: "pdf",
    delivery: defaultOptions.deliveries[0],
    schedule: defaultOptions.schedules[0],
    email: "reportes@minimarket.com",
    preset: "",
    includeData: ["Ventas netas", "Tickets promedio", "Conversion por hora"]
  });

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const response = await apiRequest("/reports/options");
        setOptions(response);
        setConfig((prev) => ({
          ...prev,
          branch: response.branches[0] || prev.branch,
          category: response.categories[0] || prev.category,
          metric: response.metrics[0] || prev.metric,
          delivery: response.deliveries[0] || prev.delivery,
          schedule: response.schedules[0] || prev.schedule,
          includeData: response.includeData?.length ? response.includeData : prev.includeData
        }));
      } catch (error) {
        setStatusMessage("No se pudieron cargar las opciones de reportes.");
      }
    };

    const loadTemplates = async () => {
      try {
        const response = await apiRequest("/reports/templates");
        setTemplates(response);
      } catch (error) {
        setTemplates([]);
      }
    };

    loadOptions();
    loadTemplates();
  }, []);

  const updateConfig = (updates) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  const toggleListValue = (field, value) => {
    setConfig((prev) => {
      const current = prev[field] || [];
      const exists = current.includes(value);
      return {
        ...prev,
        [field]: exists ? current.filter((item) => item !== value) : [...current, value]
      };
    });
  };

  const downloadReport = async (preset = "") => {
    try {
      setStatusMessage("Generando reporte...");
      const payload = { ...config, preset };
      const { blob, contentDisposition } = await apiRequestBlob("/reports/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const filenameMatch = contentDisposition.match(/filename="(.+?)"/);
      const filename = filenameMatch ? filenameMatch[1] : `reporte.${config.format}`;
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      setStatusMessage("Reporte descargado.");
    } catch (error) {
      setStatusMessage("No se pudo generar el reporte.");
    }
  };

  const saveTemplate = async () => {
    try {
      const response = await apiRequest("/reports/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: templateName, config })
      });
      setTemplates((prev) => [response, ...prev]);
      setTemplateName("");
      setStatusMessage("Plantilla guardada.");
    } catch (error) {
      setStatusMessage("No se pudo guardar la plantilla.");
    }
  };

  const applyTemplate = (template) => {
    if (!template?.config) {
      return;
    }
    setConfig((prev) => ({ ...prev, ...template.config }));
    setStatusMessage(`Plantilla aplicada: ${template.name}`);
  };

  return (
    <div className="space-y-6">
      <div className="card-surface rounded-2xl p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-xl">Panel de reportes</h2>
            <p className="text-sm text-slate-500">Configura filtros, categorias y formatos de exportacion.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              value={templateName}
              onChange={(event) => setTemplateName(event.target.value)}
              placeholder="Nombre de plantilla"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <button
              onClick={saveTemplate}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600"
            >
              Guardar plantilla
            </button>
            <button
              onClick={() => downloadReport("")}
              className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-white shadow-lg"
            >
              Generar reporte
            </button>
          </div>
        </div>

        {statusMessage ? (
          <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
            {statusMessage}
          </div>
        ) : null}

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Filtros</div>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Rango de fechas</div>
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="date"
                    value={config.startDate}
                    onChange={(event) => updateConfig({ startDate: event.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                  <input
                    type="date"
                    value={config.endDate}
                    onChange={(event) => updateConfig({ endDate: event.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Sucursal / Almacen</div>
                <select
                  value={config.branch}
                  onChange={(event) => updateConfig({ branch: event.target.value })}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                >
                  {options.branches.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Turno / Caja</div>
                <select
                  value={config.register}
                  onChange={(event) => updateConfig({ register: event.target.value })}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="Todos">Todos</option>
                  {options.registers.map((register) => (
                    <option key={register} value={register}>
                      {register}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Estado</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {options.statuses.map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => updateConfig({ status })}
                      className={
                        config.status === status
                          ? "rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600"
                          : "rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                      }
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Categorias y metricas</div>
            <div className="mt-4 space-y-3 text-sm">
              <select
                value={config.category}
                onChange={(event) => updateConfig({ category: event.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
              >
                {options.categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <select
                value={config.metric}
                onChange={(event) => updateConfig({ metric: event.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
              >
                {options.metrics.map((metric) => (
                  <option key={metric} value={metric}>
                    {metric}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-500">
                {"Margen,Impuestos,Descuentos,Formas de pago".split(",").map((metric) => (
                  <label key={metric} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
                    <input
                      type="checkbox"
                      checked={config.metrics.includes(metric)}
                      onChange={() => toggleListValue("metrics", metric)}
                    />
                    {metric}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Entrega y exportacion</div>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Formato</div>
                <div className="mt-2 grid gap-2">
                  {options.formats.map((format) => (
                    <button
                      key={format}
                      type="button"
                      onClick={() => updateConfig({ format })}
                      className={
                        config.format === format
                          ? "flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-700"
                          : "flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2"
                      }
                    >
                      <span>{format.toUpperCase()}</span>
                      <span className="text-xs text-slate-400">{format === "excel" ? "XLSX" : format === "word" ? "DOCX" : "PDF"}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Destino</div>
                <select
                  value={config.delivery}
                  onChange={(event) => updateConfig({ delivery: event.target.value })}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                >
                  {options.deliveries.map((delivery) => (
                    <option key={delivery} value={delivery}>
                      {delivery}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Programacion</div>
                <select
                  value={config.schedule}
                  onChange={(event) => updateConfig({ schedule: event.target.value })}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                >
                  {options.schedules.map((schedule) => (
                    <option key={schedule} value={schedule}>
                      {schedule}
                    </option>
                  ))}
                </select>
              </div>
              <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                Se enviara a: {config.email}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card-surface rounded-2xl p-5">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Reportes rapidos</div>
          <div className="mt-4 space-y-3 text-sm">
            {options.quickReports.map((report) => (
              <button
                key={report}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-600"
                onClick={() => downloadReport(report)}
              >
                {report}
              </button>
            ))}
          </div>
        </div>
        <div className="card-surface rounded-2xl p-5">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Comparativas</div>
          <div className="mt-4 space-y-3 text-sm">
            {options.comparisons.map((comparison) => (
              <button
                key={comparison}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-600"
                onClick={() => downloadReport(comparison)}
              >
                {comparison}
              </button>
            ))}
          </div>
        </div>
        <div className="card-surface rounded-2xl p-5">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Datos incluidos</div>
          <div className="mt-4 grid gap-2 text-xs text-slate-500">
            {options.includeData.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleListValue("includeData", item)}
                className={
                  config.includeData.includes(item)
                    ? "rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-700"
                    : "rounded-lg border border-slate-200 bg-white px-3 py-2"
                }
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card-surface rounded-2xl p-5">
        <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Plantillas guardadas</div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {templates.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
              Aun no hay plantillas guardadas.
            </div>
          ) : (
            templates.map((template) => (
              <button
                key={template.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm"
                onClick={() => applyTemplate(template)}
              >
                <div>
                  <div className="font-medium text-slate-700">{template.name}</div>
                  <div className="text-xs text-slate-400">{template.createdAt}</div>
                </div>
                <span className="text-xs text-slate-400">Aplicar</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

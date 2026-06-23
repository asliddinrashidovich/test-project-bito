import React, { useState } from "react";
import { reportApi } from "../api";
import type { SalesReport } from "../types";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Alert } from "../components/ui/Alert";

function today() {
  return new Date().toISOString().split("T")[0];
}

function monthStart() {
  const d = new Date();
  d.setDate(1);
  return d.toISOString().split("T")[0];
}

export const ReportPage: React.FC = () => {
  const [from, setFrom] = useState(monthStart());
  const [to, setTo] = useState(today());
  const [report, setReport] = useState<SalesReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReport = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await reportApi.sales(from, to);
      // Backend returns array from facet pipeline; normalize
      const raw = Array.isArray(data) ? data[0] : data;
      setReport(raw as SalesReport);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load report.");
    } finally {
      setLoading(false);
    }
  };

  const totals = report?.totals?.[0];

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-lg font-semibold text-gray-900 mb-5">Sales Report</h2>

      <div className="bg-white border border-gray-200 rounded-lg px-5 py-4 mb-5">
        <div className="flex items-end gap-4">
          <Input
            label="From"
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
          <Input
            label="To"
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
          <Button loading={loading} onClick={fetchReport}>
            Generate
          </Button>
        </div>
      </div>

      {error && <Alert type="error" message={error} />}

      {report && (
        <div className="space-y-5">
          {/* Summary cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg px-5 py-4">
              <p className="text-xs text-gray-500 uppercase tracking-wide">
                Total Revenue
              </p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ${totals?.revenue?.toFixed(2) ?? "0.00"}
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-5 py-4">
              <p className="text-xs text-gray-500 uppercase tracking-wide">
                Total Margin
              </p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                ${totals?.margin?.toFixed(2) ?? "0.00"}
              </p>
              {totals && totals.revenue > 0 && (
                <p className="text-xs text-gray-400 mt-0.5">
                  {((totals.margin / totals.revenue) * 100).toFixed(1)}% margin
                  rate
                </p>
              )}
            </div>
          </div>

          {/* Top products */}
          <div className="bg-white border border-gray-200 rounded-lg">
            <div className="px-5 py-3 border-b border-gray-100">
              <h3 className="font-medium text-gray-800 text-sm">
                Top Products by Quantity
              </h3>
            </div>
            {report.topProducts?.length === 0 ? (
              <p className="px-5 py-4 text-sm text-gray-400">
                No sales in this period.
              </p>
            ) : (
              <div className="divide-y divide-gray-50">
                {report.topProducts?.map((p, i) => (
                  <div
                    key={p._id}
                    className="flex items-center gap-3 px-5 py-3"
                  >
                    <span className="text-xs text-gray-400 w-5 text-right">
                      {i + 1}
                    </span>
                    <span className="flex-1 text-sm text-gray-800">
                      {p.name}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      {p.quantity} units
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

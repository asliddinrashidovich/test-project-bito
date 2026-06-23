import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { orderApi, webhookApi } from "../api";
import type { Receipt } from "../types";
import { Button } from "../components/ui/Button";
import { Alert } from "../components/ui/Alert";
import { useAuthStore } from "../store/authStore";

export const ReceiptPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");
  const { user } = useAuthStore(); // tenantId olish uchun

  console.log(receipt);
  const handleSimulatePayment = async (
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    e.preventDefault();
    if (!receipt) {
      setPayError("No receipt to pay.");
      return;
    }
    setPaying(true);
    setPayError("");
    const tenantId = user?.tenantId;
    if (!tenantId) {
      setPayError("Tenant ID is missing.");
      setPaying(false);
      return;
    }
    try {
      console.log("receipt", receipt);
      console.log("tenantId", tenantId);

      const res = await webhookApi.simulatePayment(receipt.id, tenantId);

      console.log("payment response", res);

      const updated = await orderApi.getReceipt(receipt.id);

      console.log("updated receipt", updated);

      setReceipt(updated);
    } catch (err: any) {
      console.log("PAYMENT ERROR", err);
      console.log("STATUS", err?.response?.status);
      console.log("DATA", err?.response?.data);

      setPayError(err?.response?.data?.message || "Payment failed.");
    }
  };
  useEffect(() => {
    if (!id) return;
    orderApi
      .getReceipt(id)
      .then(setReceipt)
      .catch(() => setError("Receipt not found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-md mx-auto mt-10">
        <div className="bg-white border border-gray-200 rounded-lg p-6 animate-pulse space-y-3">
          <div className="h-5 bg-gray-100 rounded w-1/2" />
          <div className="h-4 bg-gray-100 rounded" />
          <div className="h-4 bg-gray-100 rounded w-3/4" />
        </div>
      </div>
    );
  }

  if (error || !receipt) {
    return (
      <div className="max-w-md mx-auto mt-10">
        <Alert type="error" message={error || "Receipt not found."} />
        <Button
          className="mt-4"
          variant="secondary"
          onClick={() => navigate("/catalog")}
        >
          Back to catalog
        </Button>
      </div>
    );
  }

  const statusBadge =
    receipt.status === "paid" ? (
      <span className="bg-green-100 text-green-700 text-xs font-medium px-2.5 py-1 rounded-full">
        Paid
      </span>
    ) : (
      <span className="bg-yellow-100 text-yellow-700 text-xs font-medium px-2.5 py-1 rounded-full">
        Pending payment
      </span>
    );

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">Order Receipt</h2>
            <p className="text-xs text-gray-400 mt-0.5">#{receipt.id}</p>
          </div>
          {statusBadge}
        </div>

        <div className="px-6 py-4 divide-y divide-gray-50">
          {receipt.items.map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2.5">
              <div>
                <p className="text-sm text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-400">
                  {item.quantity} × ${item.salePrice.toFixed(2)}
                </p>
              </div>
              <span className="text-sm font-medium text-gray-900">
                ${(item.quantity * item.salePrice).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <span className="font-semibold text-gray-700">Total</span>
          <span className="text-xl font-bold text-gray-900">
            ${receipt.total.toFixed(2)}
          </span>
        </div>

        {receipt.createdAt && (
          <div className="px-6 pb-4 text-xs text-gray-400">
            {new Date(receipt.createdAt).toLocaleString()}
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-3">
        <Button
          variant="secondary"
          onClick={() => navigate("/catalog")}
          className="flex-1 justify-center"
        >
          New sale
        </Button>
        {receipt.status === "pending_payment" && (
          <Button onClick={handleSimulatePayment} loading={paying}>
            Simulate Payment (Demo)
          </Button>
        )}
      </div>
    </div>
  );
};

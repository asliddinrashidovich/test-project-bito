import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { orderApi } from '../api';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';

export const CartPage: React.FC = () => {
  const { items, updateQuantity, removeItem, clearCart, total } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setError('');
    setLoading(true);
    try {
      // Only send productId + quantity — server re-derives prices and validates stock
      const payload = items.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
      }));
      const order = await orderApi.create(payload);
      clearCart();
      navigate(`/receipt/${order.id}`);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Checkout failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg">Your cart is empty.</p>
        <Button
          variant="secondary"
          className="mt-4"
          onClick={() => navigate('/catalog')}
        >
          Browse catalog
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-lg font-semibold text-gray-900 mb-5">Cart</h2>

      {error && (
        <div className="mb-4">
          <Alert type="error" message={error} />
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {items.map((item) => (
          <div key={item.productId} className="flex items-center gap-4 px-4 py-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
              <p className="text-xs text-gray-400">${item.salePrice.toFixed(2)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                className="w-7 h-7 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 text-sm"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                disabled={item.quantity >= item.stock}
                className="w-7 h-7 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-40 text-sm"
              >
                +
              </button>
            </div>
            <div className="w-20 text-right">
              <p className="text-sm font-semibold text-gray-900">
                ${(item.salePrice * item.quantity).toFixed(2)}
              </p>
            </div>
            <button
              onClick={() => removeItem(item.productId)}
              className="text-gray-300 hover:text-red-500 transition-colors ml-1"
              aria-label="Remove"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 bg-white border border-gray-200 rounded-lg px-4 py-3 flex items-center justify-between">
        <span className="font-medium text-gray-700">Total</span>
        <span className="text-xl font-bold text-gray-900">${total().toFixed(2)}</span>
      </div>

      <div className="mt-4 flex gap-3 justify-end">
        <Button variant="ghost" onClick={() => clearCart()}>
          Clear cart
        </Button>
        <Button loading={loading} onClick={handleCheckout}>
          Place order
        </Button>
      </div>

      <p className="text-xs text-gray-400 mt-3 text-right">
        Prices and stock are verified server-side at checkout.
      </p>
    </div>
  );
};

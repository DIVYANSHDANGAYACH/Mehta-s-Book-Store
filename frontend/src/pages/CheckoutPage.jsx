import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import PageShell from "../components/PageShell";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { showToast } = useToast();
  const [shippingAddress, setShippingAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [loading, setLoading] = useState(false);

  const placeOrder = async () => {
    if (!items.length) {
      showToast("Your cart is empty.", "error");
      return;
    }
    if (!shippingAddress.trim()) {
      showToast("Please add shipping address.", "error");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/orders", { shippingAddress, paymentMethod });
      clearCart();
      showToast("Order placed successfully!", "success");
      navigate(`/invoice/${data.order._id}`, { state: { order: data.order } });
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to place order.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell>
      <section className="section-shell py-10">
        <h1 className="font-title text-4xl text-white">Checkout</h1>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <article className="glass-card rounded-2xl p-6 lg:col-span-2">
            <h2 className="font-title text-2xl text-white">Shipping & Payment</h2>
            <label className="mt-4 block text-sm text-white/70">
              Shipping Address
              <textarea
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                rows={4}
                className="mt-2 w-full rounded-xl border border-white/20 bg-black/20 p-3 text-white outline-none"
                placeholder="House no, street, area, city, pincode"
              />
            </label>
            <label className="mt-4 block text-sm text-white/70">
              Payment Method
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/20 bg-black/30 p-3 text-white outline-none"
              >
                <option className="bg-surface">Cash on Delivery</option>
                <option className="bg-surface">UPI</option>
                <option className="bg-surface">Card</option>
              </select>
            </label>
          </article>

          <aside className="glass-card rounded-2xl p-6">
            <h3 className="font-title text-2xl text-white">Order Summary</h3>
            <div className="mt-3 space-y-3">
              {items.map((item) => (
                <div key={item.bookId} className="flex items-center justify-between text-sm text-white/80">
                  <span className="line-clamp-1 max-w-[70%]">{item.title}</span>
                  <span>
                    {item.quantity} x INR {item.price}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 border-t border-white/15 pt-4 text-sm">
              <div className="flex items-center justify-between text-white/70">
                <span>Subtotal</span>
                <span className="text-gold">INR {subtotal.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={placeOrder}
              disabled={loading}
              className="mt-6 w-full rounded-lg bg-gold px-4 py-3 text-sm font-bold uppercase tracking-wide text-black transition hover:brightness-110 disabled:opacity-70"
            >
              {loading ? "Placing..." : "Place Order"}
            </button>
          </aside>
        </div>
      </section>
    </PageShell>
  );
};

export default CheckoutPage;


import { useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import api from "../api/axios";
import PageShell from "../components/PageShell";

const InvoicePage = () => {
  const { orderId } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);

  useEffect(() => {
    if (order) {
      return;
    }
    const fetchOrder = async () => {
      try {
        const { data } = await api.get("/orders");
        const current = data.orders.find((item) => item._id === orderId);
        setOrder(current || null);
      } catch (error) {
        setOrder(null);
      }
    };
    fetchOrder();
  }, [order, orderId]);

  const total = useMemo(() => {
    if (!order?.items) {
      return 0;
    }
    return order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [order]);

  if (!order) {
    return (
      <PageShell>
        <section className="section-shell py-16 text-center text-white/70">Invoice not found.</section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <section className="section-shell py-10">
        <article className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <h1 className="font-title text-4xl text-white">Invoice</h1>
          <p className="mt-2 text-sm text-white/60">Order ID: {order._id}</p>
          <p className="text-sm text-white/60">Date: {new Date(order.createdAt).toLocaleString("en-IN")}</p>
          <p className="mt-2 text-sm text-white/70">Shipping Address: {order.shippingAddress}</p>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 text-white/70">
                  <th className="py-3">Book</th>
                  <th className="py-3">Qty</th>
                  <th className="py-3">Price</th>
                  <th className="py-3">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={item.bookId} className="border-b border-white/10 text-white/85">
                    <td className="py-3">{item.title}</td>
                    <td className="py-3">{item.quantity}</td>
                    <td className="py-3">INR {item.price}</td>
                    <td className="py-3">INR {(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-center justify-end">
            <p className="text-lg font-semibold text-gold">Grand Total: INR {total.toFixed(2)}</p>
          </div>
        </article>
      </section>
    </PageShell>
  );
};

export default InvoicePage;


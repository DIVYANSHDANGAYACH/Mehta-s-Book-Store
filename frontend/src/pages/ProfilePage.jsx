import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import PageShell from "../components/PageShell";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { items, subtotal } = useCart();
  const { showToast } = useToast();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders");
        setOrders(data.orders || []);
      } catch (error) {
        setOrders([]);
      }
    };
    fetchOrders();
  }, []);

  const handleLogout = () => {
    logout();
    showToast("Logged out successfully.", "info");
    navigate("/");
  };

  return (
    <PageShell>
      <section className="section-shell py-12">
        <div className="grid gap-6 lg:grid-cols-3">
          <motion.article
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl p-6"
          >
            <h1 className="font-title text-3xl text-white">Welcome, {user?.name}</h1>
            <p className="mt-2 text-sm text-white/70">{user?.email}</p>
            <button
              onClick={handleLogout}
              className="mt-6 rounded-lg border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:border-gold hover:text-gold"
            >
              Logout
            </button>
          </motion.article>

          <article className="glass-card rounded-2xl p-6">
            <h2 className="font-title text-2xl text-white">Saved Cart</h2>
            <p className="mt-2 text-sm text-white/70">{items.length} unique items in your cart.</p>
            <p className="mt-1 text-sm text-gold">Current subtotal: INR {subtotal.toFixed(2)}</p>
            <Link to="/checkout" className="mt-4 inline-block text-sm text-gold">
              Continue to Checkout
            </Link>
          </article>

          <article className="glass-card rounded-2xl p-6">
            <h2 className="font-title text-2xl text-white">Wishlist</h2>
            <p className="mt-2 text-sm text-white/70">
              Wishlist infrastructure is ready in the backend model and can be expanded next.
            </p>
          </article>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="font-title text-3xl text-white">Your Orders</h2>
          {orders.length === 0 ? (
            <p className="mt-3 text-sm text-white/65">No orders yet. Place your first order today.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {orders.map((order) => (
                <div key={order._id} className="glass-card rounded-xl p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-white">Order #{order._id.slice(-6)}</p>
                    <p className="text-xs text-white/60">
                      {new Date(order.createdAt).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-gold">INR {order.subtotal.toFixed(2)}</p>
                  <p className="mt-1 text-xs text-white/60">Status: {order.status}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
};

export default ProfilePage;


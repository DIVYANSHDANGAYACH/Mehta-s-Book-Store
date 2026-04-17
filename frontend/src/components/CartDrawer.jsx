import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CartDrawer = ({ open, onClose }) => {
  const { items, subtotal, increaseQty, decreaseQty, removeFromCart } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 180, damping: 23 }}
            className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col border-l border-white/10 bg-surface"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <h3 className="font-title text-2xl text-white">Your Cart</h3>
              <button onClick={onClose} className="rounded-full border border-white/20 p-2 text-white/70">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="glass-card flex h-full flex-col items-center justify-center rounded-2xl p-8 text-center">
                  <ShoppingBag className="mb-3 text-gold" />
                  <p className="text-white">Your cart is empty.</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.bookId} className="glass-card rounded-xl p-3">
                    <div className="flex gap-3">
                      <img src={item.image} alt={item.title} className="h-20 w-14 rounded object-cover" />
                      <div className="flex-1">
                        <p className="line-clamp-2 text-sm font-semibold text-white">{item.title}</p>
                        <p className="mt-1 text-xs text-white/60">{item.author}</p>
                        <p className="mt-2 text-sm font-bold text-gold">INR {item.price}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            onClick={() => decreaseQty(item.bookId)}
                            className="rounded border border-white/30 p-1 text-white/80"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-sm text-white">{item.quantity}</span>
                          <button
                            onClick={() => increaseQty(item.bookId)}
                            className="rounded border border-white/30 p-1 text-white/80"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.bookId)}
                        className="self-start rounded border border-rose-400/30 p-1.5 text-rose-300"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-white/10 p-4">
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="text-white/70">Subtotal</span>
                <span className="font-semibold text-gold">INR {subtotal.toFixed(2)}</span>
              </div>
              <Link
                to="/checkout"
                onClick={onClose}
                className="block w-full rounded-lg bg-gold px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-black transition hover:brightness-110"
              >
                Proceed to Checkout
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;


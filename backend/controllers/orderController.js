import { makeId, readCollection, writeCollection } from "../utils/jsonStore.js";

const calculateSubtotal = (items = []) =>
  items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);

const createOrder = async (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;
  const carts = await readCollection("carts");
  const cart = carts.find((item) => item.userId === req.user._id);

  if (!cart?.items?.length) {
    return res.status(400).json({ message: "Cart is empty." });
  }

  if (!shippingAddress?.trim()) {
    return res.status(400).json({ message: "Shipping address is required." });
  }

  const orders = await readCollection("orders");
  const order = {
    _id: makeId(),
    user: req.user._id,
    items: cart.items,
    subtotal: calculateSubtotal(cart.items),
    shippingAddress: shippingAddress.trim(),
    paymentMethod: paymentMethod || "Cash on Delivery",
    status: "Placed",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  orders.push(order);
  await writeCollection("orders", orders);

  cart.items = [];
  cart.updatedAt = new Date().toISOString();
  await writeCollection("carts", carts);

  return res.status(201).json({ message: "Order placed successfully.", order });
};

const getOrders = async (req, res) => {
  const orders = await readCollection("orders");
  const userOrders = orders
    .filter((item) => item.user === req.user._id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return res.json({ orders: userOrders });
};

export { createOrder, getOrders };

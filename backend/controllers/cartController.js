import { makeId, readCollection, writeCollection } from "../utils/jsonStore.js";

const normalizeItems = (items = []) =>
  items
    .filter((item) => item.bookId && item.title && item.price)
    .map((item) => ({
      bookId: item.bookId,
      title: item.title,
      author: item.author || "Unknown",
      image: item.image || "",
      price: Number(item.price),
      quantity: Math.max(1, Number(item.quantity || 1))
    }));

const calculateTotal = (cart = []) =>
  cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);

const findOrCreateCart = async (userId) => {
  const carts = await readCollection("carts");
  let cart = carts.find((item) => item.userId === userId);

  if (!cart) {
    cart = {
      _id: makeId(),
      userId,
      items: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    carts.push(cart);
    await writeCollection("carts", carts);
  }

  return { carts, cart };
};

const getCart = async (req, res) => {
  const { cart } = await findOrCreateCart(req.user._id);
  return res.json({ items: cart.items, total: calculateTotal(cart.items) });
};

const syncCart = async (req, res) => {
  const { items = [] } = req.body;
  const normalizedItems = normalizeItems(items);
  const { carts, cart } = await findOrCreateCart(req.user._id);
  cart.items = normalizedItems;
  cart.updatedAt = new Date().toISOString();
  await writeCollection("carts", carts);

  return res.json({
    message: "Cart synced.",
    items: cart.items,
    total: calculateTotal(cart.items)
  });
};

const addToCart = async (req, res) => {
  const { item } = req.body;
  if (!item?.bookId) {
    return res.status(400).json({ message: "Valid cart item required." });
  }

  const { carts, cart } = await findOrCreateCart(req.user._id);
  const existing = cart.items.find((cartItem) => cartItem.bookId === item.bookId);

  if (existing) {
    existing.quantity += Math.max(1, Number(item.quantity || 1));
  } else {
    cart.items.push({
      ...item,
      quantity: Math.max(1, Number(item.quantity || 1))
    });
  }

  cart.updatedAt = new Date().toISOString();
  await writeCollection("carts", carts);

  return res.json({
    message: "Item added to cart.",
    items: cart.items,
    total: calculateTotal(cart.items)
  });
};

const updateCartItem = async (req, res) => {
  const { bookId } = req.params;
  const quantity = Math.max(1, Number(req.body.quantity || 1));
  const { carts, cart } = await findOrCreateCart(req.user._id);
  const item = cart.items.find((cartItem) => cartItem.bookId === bookId);

  if (!item) {
    return res.status(404).json({ message: "Cart item not found." });
  }

  item.quantity = quantity;
  cart.updatedAt = new Date().toISOString();
  await writeCollection("carts", carts);

  return res.json({
    message: "Cart item updated.",
    items: cart.items,
    total: calculateTotal(cart.items)
  });
};

const removeCartItem = async (req, res) => {
  const { bookId } = req.params;
  const { carts, cart } = await findOrCreateCart(req.user._id);
  cart.items = cart.items.filter((item) => item.bookId !== bookId);
  cart.updatedAt = new Date().toISOString();
  await writeCollection("carts", carts);

  return res.json({
    message: "Cart item removed.",
    items: cart.items,
    total: calculateTotal(cart.items)
  });
};

const clearCart = async (req, res) => {
  const { carts, cart } = await findOrCreateCart(req.user._id);
  cart.items = [];
  cart.updatedAt = new Date().toISOString();
  await writeCollection("carts", carts);

  return res.json({ message: "Cart cleared.", items: [], total: 0 });
};

export { getCart, syncCart, addToCart, updateCartItem, removeCartItem, clearCart };

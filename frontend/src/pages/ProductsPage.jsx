import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import fallbackBooks from "../data/fallbackBooks";
import BookCard from "../components/BookCard";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import PageShell from "../components/PageShell";

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const [books, setBooks] = useState(fallbackBooks);
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [activeCategory, setActiveCategory] = useState(searchParams.get("category") || "All");
  const [selectedBook, setSelectedBook] = useState(null);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const { data } = await api.get("/books");
        setBooks(data.books || fallbackBooks);
      } catch (error) {
        setBooks(fallbackBooks);
      }
    };

    fetchBooks();
  }, []);

  const categories = useMemo(() => ["All", ...new Set(books.map((book) => book.category))], [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesCategory = activeCategory === "All" || book.category === activeCategory;
      const matchesSearch = book.title.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [books, activeCategory, query]);

  const handleAdd = (book) => {
    addToCart(book);
    showToast(`${book.title} added to cart`, "success");
  };

  return (
    <PageShell>
      <section className="section-shell py-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h1 className="font-title text-4xl text-white">Book Collection</h1>
            <p className="mt-2 text-sm text-white/70">Discover all premium picks in one place.</p>
          </div>
          <div className="flex w-full max-w-sm items-center rounded-xl border border-white/20 bg-black/35 px-3 py-2">
            <Search size={18} className="text-white/60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search books..."
              className="w-full bg-transparent px-3 py-1 text-sm text-white outline-none"
            />
          </div>
        </motion.div>

        <div className="mb-6 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                activeCategory === category
                  ? "bg-gold text-black"
                  : "border border-white/20 text-white/75 hover:border-gold hover:text-gold"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={handleAdd}
              onView={(b) => setSelectedBook(b)}
            />
          ))}
        </div>
      </section>

      {selectedBook && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4">
          <div className="glass-card max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6">
            <h3 className="font-title text-3xl text-white">{selectedBook.title}</h3>
            <p className="mt-2 text-sm text-white/70">by {selectedBook.author}</p>
            <img
              src={selectedBook.image}
              alt={selectedBook.title}
              className="mt-4 h-72 w-full rounded-xl object-cover"
            />
            <p className="mt-4 text-sm text-white/70">{selectedBook.description}</p>
            <div className="mt-6 flex gap-2">
              <button
                onClick={() => {
                  handleAdd(selectedBook);
                  setSelectedBook(null);
                }}
                className="rounded-lg bg-gold px-4 py-2 text-sm font-bold text-black"
              >
                Add to Cart
              </button>
              <button
                onClick={() => setSelectedBook(null)}
                className="rounded-lg border border-white/20 px-4 py-2 text-sm text-white/80"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
};

export default ProductsPage;


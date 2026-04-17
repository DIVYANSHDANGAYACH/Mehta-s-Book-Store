import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import fallbackBooks from "../data/fallbackBooks";
import BookCard from "../components/BookCard";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import PageShell from "../components/PageShell";

const testimonials = [
  {
    name: "Ananya Shah",
    quote:
      "The UI feels premium, checkout is fast, and my cart stays saved every time I log back in."
  },
  {
    name: "Rohan Mehta",
    quote: "I discovered my next favorite books through the trending section. Smooth experience."
  },
  {
    name: "Ira Vora",
    quote: "Beautiful on mobile and desktop. Looks like a real startup-grade bookstore."
  }
];

const HomePage = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [books, setBooks] = useState(fallbackBooks);
  const [query, setQuery] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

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

  const suggestions = useMemo(() => {
    if (!query.trim()) {
      return [];
    }
    const q = query.toLowerCase();
    return books.filter((book) => book.title.toLowerCase().includes(q)).slice(0, 5);
  }, [query, books]);

  const featuredBooks = books.filter((book) => book.featured).slice(0, 4);
  const trendingBooks = books.filter((book) => book.trending).slice(0, 4);
  const categories = [...new Set(books.map((book) => book.category))];

  const handleAdd = (book) => {
    addToCart(book);
    showToast(`${book.title} added to cart`, "success");
  };

  return (
    <PageShell>
      <section className="bg-hero pb-20 pt-14">
        <div className="section-shell">
          <motion.div
            className="grid items-center gap-10 md:grid-cols-2"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="mb-4 inline-flex rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-gold">
                Curated Classics & Modern Hits
              </p>
              <h1 className="font-title text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
                Where stories meet <span className="gold-text">premium design</span>.
              </h1>
              <p className="mt-6 max-w-xl text-white/70">
                Discover meaningful books, clean browsing, and a luxury bookstore vibe built for
                modern readers.
              </p>

              <div className="relative mt-8 max-w-xl">
                <div className="flex items-center rounded-xl border border-white/20 bg-black/35 px-3 py-2">
                  <Search size={18} className="text-white/60" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search titles like Atomic Habits..."
                    className="w-full bg-transparent px-3 py-1 text-sm text-white outline-none placeholder:text-white/40"
                  />
                  <button
                    onClick={() => navigate(`/products?q=${encodeURIComponent(query)}`)}
                    className="rounded-lg bg-gold px-3 py-2 text-xs font-bold uppercase text-black"
                  >
                    Search
                  </button>
                </div>

                {suggestions.length > 0 && (
                  <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-white/20 bg-surface shadow-2xl">
                    {suggestions.map((book) => (
                      <button
                        key={book.id}
                        onClick={() => navigate(`/products?q=${encodeURIComponent(book.title)}`)}
                        className="block w-full border-b border-white/10 px-4 py-2 text-left text-sm text-white/80 transition hover:bg-white/5"
                      >
                        {book.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-6"
            >
              <img
                src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1300&q=80"
                alt="Premium bookshelf banner"
                className="h-80 w-full rounded-2xl object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section-shell py-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-title text-3xl text-white">Featured Books</h2>
          <Link to="/products" className="inline-flex items-center gap-1 text-sm text-gold">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={handleAdd}
              onView={(b) => setSelectedBook(b)}
            />
          ))}
        </div>
      </section>

      <section className="section-shell py-8">
        <h2 className="mb-6 font-title text-3xl text-white">Categories</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => navigate(`/products?category=${encodeURIComponent(category)}`)}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 transition hover:border-gold hover:text-gold"
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="section-shell py-16">
        <h2 className="mb-8 font-title text-3xl text-white">Trending Right Now</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trendingBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={handleAdd}
              onView={(b) => setSelectedBook(b)}
            />
          ))}
        </div>
      </section>

      <section className="section-shell py-16">
        <h2 className="mb-8 font-title text-3xl text-white">What Readers Say</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <motion.article
              key={testimonial.name}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-5"
            >
              <p className="text-sm text-white/75">&quot;{testimonial.quote}&quot;</p>
              <p className="mt-4 text-sm font-semibold text-gold">{testimonial.name}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <footer className="mt-8 border-t border-white/10 py-8">
        <div className="section-shell flex flex-col items-start justify-between gap-3 text-sm text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Mehta&apos;s Book Store. Crafted with precision.</p>
          <p>Books. Ideas. Growth.</p>
        </div>
      </footer>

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

export default HomePage;


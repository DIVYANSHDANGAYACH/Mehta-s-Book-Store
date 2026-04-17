import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useState } from "react";

const fetchGoogleCover = async (title, author) => {
  const q = encodeURIComponent(`intitle:${title} inauthor:${author}`);
  const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${q}&maxResults=1`);
  const data = await response.json();
  return data?.items?.[0]?.volumeInfo?.imageLinks?.thumbnail || "";
};

const BookCard = ({ book, onAddToCart, onView }) => {
  const [imgSrc, setImgSrc] = useState(book.image);
  const [recovering, setRecovering] = useState(false);

  const handleImageError = async () => {
    if (recovering) {
      return;
    }
    setRecovering(true);
    try {
      const fallback = await fetchGoogleCover(book.title, book.author);
      if (fallback) {
        setImgSrc(fallback);
      }
    } catch (error) {
      setImgSrc(
        "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/512px-No-Image-Placeholder.svg.png"
      );
    }
  };

  return (
    <motion.article
      layout
      whileHover={{ y: -8, boxShadow: "0 0 32px rgba(212,175,55,0.22)" }}
      className="glass-card overflow-hidden rounded-2xl"
    >
      <div className="relative h-64 overflow-hidden bg-black/40">
        <img
          src={imgSrc}
          alt={book.title}
          onError={handleImageError}
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="space-y-3 p-4">
        <p className="text-xs uppercase tracking-wide text-gold">{book.category}</p>
        <h3 className="line-clamp-2 font-title text-xl text-white">{book.title}</h3>
        <p className="text-sm text-white/60">{book.author}</p>
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-gold">INR {book.price}</span>
          <span className="inline-flex items-center gap-1 text-white/80">
            <Star size={14} className="fill-gold text-gold" /> {book.rating}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onAddToCart(book)}
            className="rounded-lg bg-gold px-3 py-2 text-xs font-bold uppercase tracking-wide text-black transition hover:brightness-110"
          >
            Add to Cart
          </button>
          <button
            onClick={() => onView(book)}
            className="rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-gold hover:text-gold"
          >
            View Details
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default BookCard;


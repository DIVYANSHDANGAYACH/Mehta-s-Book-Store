import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";

const NotFoundPage = () => (
  <PageShell>
    <section className="section-shell py-24 text-center">
      <h1 className="font-title text-6xl text-white">404</h1>
      <p className="mt-4 text-white/70">Page not found.</p>
      <Link to="/" className="mt-6 inline-block rounded-lg bg-gold px-4 py-2 text-sm font-bold text-black">
        Back to Home
      </Link>
    </section>
  </PageShell>
);

export default NotFoundPage;


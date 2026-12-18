import { Link } from 'react-router-dom';
export function NotFoundPage() {
  return (
    <section className="not-found">
      <span>404</span>
      <h1>This table is empty.</h1>
      <p>The page you’re looking for isn’t on our menu.</p>
      <Link className="btn btn-primary" to="/">
        Back home
      </Link>
    </section>
  );
}

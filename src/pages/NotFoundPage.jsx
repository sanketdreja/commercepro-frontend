import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-error">404 - Not found</h2>
      <p className="text-sm text-base-content/70">
        The page you&apos;re looking for does not exist.
      </p>
      <Link to="/store" className="btn btn-outline btn-sm">
        Go to store
      </Link>
    </div>
  );
}

export default NotFoundPage;

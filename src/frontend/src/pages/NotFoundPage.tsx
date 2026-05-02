import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div
      className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center px-4 text-center gap-6"
      data-ocid="notfound.page"
    >
      <h1 className="text-8xl font-black text-primary">404</h1>
      <p className="text-2xl font-bold text-foreground">Page Not Found</p>
      <p className="text-muted-foreground max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-semibold hover:opacity-90 transition-smooth"
        data-ocid="notfound.home_link"
      >
        Go to Homepage
      </Link>
    </div>
  );
}

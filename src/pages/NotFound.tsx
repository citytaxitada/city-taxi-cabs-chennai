import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="prerender-status-code" content="404" />
        <link rel="canonical" href="https://cabschennai.in/" />
        <title>Page Not Found | City Cabs Chennai</title>
        <meta name="description" content="Page not found. Return to City Cabs Chennai for 24/7 airport and outstation taxi booking." />
      </Helmet>
      <div className="flex min-h-screen items-center justify-center bg-muted">
        <div className="text-center max-w-md px-4">
          <h1 className="mb-4 text-4xl font-bold">404</h1>
          <p className="mb-6 text-xl text-muted-foreground">Oops! Page not found</p>
          <p className="mb-6 text-sm text-muted-foreground">
            The page <code className="bg-background px-1 rounded">{location.pathname}</code> does not exist.
          </p>
          <div className="flex flex-col gap-3 items-center">
            <Link to="/" className="text-primary underline hover:text-primary/90 font-medium">
              Return to Home
            </Link>
            <div className="flex gap-4 text-sm">
              <Link to="/services" className="text-primary underline hover:text-primary/90">Services</Link>
              <Link to="/routes" className="text-primary underline hover:text-primary/90">Routes</Link>
              <Link to="/locations" className="text-primary underline hover:text-primary/90">Locations</Link>
              <Link to="/contact" className="text-primary underline hover:text-primary/90">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;

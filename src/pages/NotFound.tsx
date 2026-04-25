import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);

    // Tell crawlers this is not indexable content (prevents soft-404 penalties)
    const prevTitle = document.title;
    document.title = "Page not found | Tip Top Blinds";

    let robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    const hadRobots = !!robots;
    const prevRobots = robots?.getAttribute("content") ?? null;
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", "noindex, follow");

    return () => {
      document.title = prevTitle;
      if (hadRobots && prevRobots !== null) {
        robots?.setAttribute("content", prevRobots);
      } else {
        robots?.remove();
      }
    };
  }, [location.pathname]);

  const popularLinks: Array<{ to: string; label: string }> = [
    { to: "/products/outdoor/zipscreens", label: "Zipscreen Blinds Melbourne" },
    { to: "/products/outdoor/alfresco-zip-screens", label: "Alfresco Zip Screens" },
    { to: "/products/awnings", label: "Outdoor Awnings" },
    { to: "/products/blinds/roller-blinds", label: "Roller Blinds" },
    { to: "/products/curtains/sheer-curtains", label: "Sheer Curtains" },
    { to: "/showroom", label: "Visit Our Showroom" },
    { to: "/contact", label: "Contact Us" },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-6">
      <div className="max-w-xl text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Error 404
        </p>
        <h1 className="mb-4 text-4xl font-light tracking-tight md:text-5xl">
          Page not found
        </h1>
        <p className="mb-8 text-base text-muted-foreground">
          The page you’re looking for has moved or no longer exists. Try one of
          our most-visited pages below, or head back home.
        </p>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {popularLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          to="/"
          className="text-sm uppercase tracking-[0.25em] text-primary underline-offset-4 hover:underline"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

import { Link } from "@/lib/router-compat";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { getRouteApi } from "@tanstack/react-router";
import LazyImage from "@/components/LazyImage";
import { Button } from "@/components/ui/button";

const RecentBlogPosts = () => {
  const { recentPosts } = getRouteApi("/").useLoaderData();

  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="label-uppercase block mb-4">From Our Blog</span>
          <h2 className="heading-section text-foreground mb-4">
            Latest Tips & Inspiration
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Expert advice and design inspiration for your window furnishing project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentPosts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group bg-background rounded-sm overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <LazyImage
                  src={post.image}
                  width={1600}
                  height={1000}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  placeholderClassName="w-full h-full"
                />
              </div>
              <div className="p-6">
                <span className="label-uppercase text-accent text-xs mb-2 block">
                  {post.category}
                </span>
                <h3 className="text-lg font-medium text-foreground mb-3 group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.publishedAt).toLocaleDateString('en-AU', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime} min
                  </span>
                </div>
                <span className="text-accent text-sm flex items-center">
                  Read More
                  <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="premiumOutline" size="lg" asChild>
            <Link to="/blog">
              View All Articles
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default RecentBlogPosts;

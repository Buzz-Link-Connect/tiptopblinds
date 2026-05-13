import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock, User, Search } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import LazyImage from "@/components/LazyImage";
import { blogPosts as staticPosts } from "@/data/blogPosts";
import { useBuzzlinkPosts, mergeWithStatic } from "@/hooks/useBuzzlinkPosts";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { posts: buzzlinkPosts } = useBuzzlinkPosts();
  const blogPosts = useMemo(
    () => mergeWithStatic(staticPosts, buzzlinkPosts),
    [buzzlinkPosts],
  );
  const getAllCategories = () => [...new Set(blogPosts.map((p) => p.category))];

  useEffect(() => {
    document.title = "Blog | Window Furnishing Tips & Guides | Tip Top Blinds";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 
        'Expert tips, guides and inspiration for window furnishings. Learn about blinds, curtains, shutters and awnings from Melbourne\'s trusted specialists.'
      );
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'Blog | Window Furnishing Tips & Guides | Tip Top Blinds');
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Expert tips, guides and inspiration for window furnishings.');
    }
  }, []);

  const categories = getAllCategories();
  const featuredPost = blogPosts[0];

  const filteredPosts = useMemo(() => {
    const posts = blogPosts.slice(1);
    const query = searchQuery.toLowerCase().trim();
    return posts.filter(post => {
      const matchesCategory = !activeCategory || post.category === activeCategory;
      const matchesSearch = !query || 
        post.title.toLowerCase().includes(query) || 
        post.excerpt.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, blogPosts]);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="label-uppercase block mb-4">Our Blog</span>
            <h1 className="heading-display text-foreground mb-6">
              Window Furnishing Tips & Inspiration
            </h1>
            <p className="text-body-lg">
              Expert advice, buying guides, and design inspiration to help you 
              create beautiful spaces with the perfect window treatments.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <Link 
            to={`/blog/${featuredPost.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-8 bg-secondary rounded-sm overflow-hidden"
          >
            <div className="aspect-video lg:aspect-auto bg-muted overflow-hidden">
              <LazyImage 
                src={featuredPost.image} 
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                placeholderClassName="w-full h-full"
              />
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <span className="label-uppercase text-accent mb-4">{featuredPost.category}</span>
              <h2 className="heading-section text-foreground mb-4 group-hover:text-accent transition-colors">
                {featuredPost.title}
              </h2>
              <p className="text-body mb-6">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {featuredPost.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(featuredPost.publishedAt).toLocaleDateString('en-AU', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {featuredPost.readTime} min read
                </span>
              </div>
              <span className="text-accent flex items-center">
                Read Article
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Search Bar */}
      <section className="pt-12 pb-4">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search articles by title or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 text-base rounded-sm border-border"
            />
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            <Button 
              variant="premiumOutline" 
              size="sm" 
              className={!activeCategory ? "bg-accent text-accent-foreground" : ""}
              onClick={() => setActiveCategory(null)}
            >
              All Posts
            </Button>
            {categories.map((category) => (
              <Button 
                key={category} 
                variant="premiumOutline" 
                size="sm"
                className={activeCategory === category ? "bg-accent text-accent-foreground" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">No posts found. Try adjusting your search or category filter.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link 
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group bg-secondary rounded-sm overflow-hidden"
                >
                  <div className="aspect-video bg-muted overflow-hidden">
                    <LazyImage 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      placeholderClassName="w-full h-full"
                    />
                  </div>
                  <div className="p-6">
                    <span className="label-uppercase text-accent text-xs">{post.category}</span>
                    <h3 className="font-serif text-lg font-medium text-foreground mt-2 mb-3 group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{new Date(post.publishedAt).toLocaleDateString('en-AU', { 
                        day: 'numeric', 
                        month: 'short', 
                        year: 'numeric' 
                      })}</span>
                      <span>{post.readTime} min read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Ready to Transform Your Windows?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book a free consultation with our experts and bring your window furnishing ideas to life.
          </p>
          <Button asChild variant="brass" size="xl">
            <Link to="/contact">
              Book Free Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;

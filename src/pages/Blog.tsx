import { Link } from "@/lib/router-compat";
import { ArrowRight, Calendar, Clock, User, Search } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import LazyImage from "@/components/LazyImage";
import { blogPosts as staticPosts } from "@/data/blogPosts";
import { useDbBlogPosts, mergePosts } from "@/hooks/useDbBlogPosts";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { posts: dbPosts } = useDbBlogPosts();
  const blogPosts = useMemo(() => mergePosts(staticPosts, dbPosts as any), [dbPosts]);
  const getAllCategories = () => [...new Set(blogPosts.map((p) => p.category))];

  useEffect(() => {
    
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
  const topicGroups = [
    { title: "Indoor Blinds", text: "Compare light control, privacy, insulation and everyday care for roller and double roller blinds.", links: [["How to choose window treatments", "how-to-choose-window-treatments"], ["Double roller blinds explained", "double-roller-blinds"], ["Roller blind materials", "top-materials-for-roller-blinds-that-last-through-daily-wear"]] },
    { title: "Curtains", text: "Learn how sheer and blockout layers work together, and how fabric choices change the feel of a room.", links: [["Blinds or curtains for Melbourne homes", "blinds-vs-curtains-melbourne"], ["Pairing roller blinds with sheers", "combining-roller-blinds-with-sheer-curtains-for-a-stylish-home"], ["Window furnishings for period homes", "traditional-window-furnishings-period-homes"]] },
    { title: "Shutters", text: "Find practical guidance for rooms where adjustable light, privacy and easy cleaning matter.", links: [["Curtains, blinds or shutters", "curtains-vs-blinds-vs-shutters-melbourne"], ["Plantation shutters for bathrooms", "transform-your-bathroom-shutters"]] },
    { title: "Outdoor & Awnings", text: "Plan useful shade and weather protection for windows, patios, pergolas and alfresco areas.", links: [["Outdoor blinds or awnings", "outdoor-blinds-vs-awnings"], ["Folding arm awnings", "folding-arm-awnings-melbourne"], ["Outdoor blinds for wind and rain", "outdoor-blinds-wind-rain-melbourne"]] },
    { title: "Motorisation", text: "Understand where powered window furnishings help with large, high or frequently used openings.", links: [["Motorised roller blind features", "discover-the-innovative-features-of-motorised-roller-blinds"], ["Motorised outdoor blinds and awnings", "motorised-outdoor-blinds-awnings-worth-it"], ["Smart motorised window treatments", "smart-living-transform-your-home-with-motorised-window-treatments"]] },
  ] as const;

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
              Clear, practical guides for Melbourne homeowners choosing, using and caring for blinds, curtains, shutters and outdoor shade. Start with the room or problem you need to solve, then compare the options before booking a free measure and quote.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="heading-section text-foreground mb-5">Browse Advice by Topic</h2>
            <p className="text-body">Good window furnishings should make daily life easier. Our guides explain how different products manage daylight, privacy, winter warmth, summer heat and outdoor comfort. They also cover cleaning, materials, motorisation and the questions worth asking before you order. Every article is written to help you narrow the choices for a Melbourne home without pushing you towards a product that does not suit the space.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topicGroups.map((group) => (
              <article key={group.title} className="bg-background border border-border rounded-sm p-6">
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">{group.title}</h3>
                <p className="text-body mb-5">{group.text}</p>
                <ul className="space-y-3">
                  {group.links.map(([label, slug]) => <li key={slug}><Link to={`/blog/${slug}`} className="text-accent inline-flex items-center">{label}<ArrowRight className="w-4 h-4 ml-2" /></Link></li>)}
                </ul>
              </article>
            ))}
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

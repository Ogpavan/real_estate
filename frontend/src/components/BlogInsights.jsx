import { Clock, ArrowRight } from "lucide-react";

const blogs = [
  {
    category: "Investment",
    title: "Top 5 Cities for Real Estate Investment in 2025",
    excerpt: "Discover the most promising real estate markets in India with high appreciation potential.",
    readTime: "5 min read",
    image: "https://images.pexels.com/photos/1043402/pexels-photo-1043402.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    color: "#8B5CF6",
  },
  {
    category: "Buying Guide",
    title: "First-Time Home Buyer? Here's Your Complete Checklist",
    excerpt: "Everything you need to know before purchasing your first property — from loans to legal docs.",
    readTime: "8 min read",
    image: "https://images.pexels.com/photos/32870/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    color: "#EC4899",
  },
  {
    category: "Market Trends",
    title: "How AI is Transforming the Indian Real Estate Market",
    excerpt: "From virtual tours to predictive pricing — AI is reshaping how Indians buy and sell property.",
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    color: "#3B82F6",
  },
];

export default function BlogInsights() {
  return (
    <section data-testid="blog-section" id="blog" className="relative bg-[#0A0F1C] py-24 lg:py-32">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16 gap-4">
          <div>
            <span className="text-sm font-semibold text-[#3B82F6] tracking-widest uppercase font-['Manrope'] mb-3 block">
              Knowledge Hub
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter text-white font-['Outfit']">
              Insights & Guides
            </h2>
          </div>
          <button
            data-testid="view-all-blogs-btn"
            className="text-sm font-medium text-[#8B5CF6] hover:text-[#A78BFA] transition-colors font-['Manrope'] shrink-0"
          >
            View All Articles &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {blogs.map((blog, i) => (
            <div
              key={i}
              data-testid={`blog-card-${i}`}
              className="group glass rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/20 cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span
                  className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full text-white"
                  style={{ background: blog.color }}
                >
                  {blog.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-base font-semibold text-white mb-2 font-['Outfit'] leading-tight group-hover:text-[#8B5CF6] transition-colors">
                  {blog.title}
                </h3>
                <p className="text-sm text-[#64748B] mb-4 font-['Manrope'] leading-relaxed line-clamp-2">
                  {blog.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-1.5 text-xs text-[#94A3B8] font-['Manrope']">
                    <Clock className="w-3.5 h-3.5" />
                    {blog.readTime}
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#8B5CF6] transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

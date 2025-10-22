import React from "react";
import { Link } from "react-router-dom";

const Blog: React.FC = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Digital Transformation in African SMEs: A Complete Guide",
      excerpt:
        "Learn how small and medium enterprises across Africa can leverage technology to scale operations, improve efficiency, and drive growth.",
      author: "Dr. Amina Hassan",
      date: "January 15, 2024",
      category: "Technology Solutions",
      readTime: "8 min read",
      image: "🚀",
    },
    {
      id: 2,
      title: "Building a Strong Brand Identity: From Concept to Market",
      excerpt:
        "Discover the essential elements of creating a compelling brand identity that resonates with your target audience and drives business success.",
      author: "Marcus Johnson",
      date: "January 12, 2024",
      category: "Branding Strategy",
      readTime: "7 min read",
      image: "🎨",
    },
    {
      id: 3,
      title:
        "E-Learning Platform Development: Best Practices for Educational Institutions",
      excerpt:
        "Explore the key considerations and strategies for developing effective e-learning platforms that enhance student engagement and learning outcomes.",
      author: "Dr. Amina Hassan",
      date: "January 10, 2024",
      category: "Educational Services",
      readTime: "9 min read",
      image: "📚",
    },
    {
      id: 4,
      title: "Startup Incubation Programs: Nurturing Innovation in Africa",
      excerpt:
        "Learn how effective startup incubation programs can accelerate business development and create sustainable entrepreneurial ecosystems.",
      author: "Sarah Okafor",
      date: "January 8, 2024",
      category: "Business Development",
      readTime: "6 min read",
      image: "💡",
    },
    {
      id: 5,
      title:
        "Cloud Infrastructure for Growing Businesses: A Strategic Approach",
      excerpt:
        "Understand how cloud infrastructure can transform your business operations and provide scalable solutions for growth across Africa.",
      author: "Marcus Johnson",
      date: "January 5, 2024",
      category: "Technology Solutions",
      readTime: "10 min read",
      image: "☁️",
    },
    {
      id: 6,
      title: "Corporate Capacity Development: Building Future-Ready Teams",
      excerpt:
        "Discover strategies for developing organizational capacity through targeted training programs and knowledge transfer initiatives.",
      author: "Dr. Amina Hassan",
      date: "January 3, 2024",
      category: "Educational Services",
      readTime: "7 min read",
      image: "👥",
    },
    {
      id: 7,
      title: "Market Entry Strategies for African Markets",
      excerpt:
        "Learn effective go-to-market strategies for businesses looking to expand across different African markets and regions.",
      author: "Sarah Okafor",
      date: "January 1, 2024",
      category: "Business Development",
      readTime: "8 min read",
      image: "🌍",
    },
    {
      id: 8,
      title: "Visual Communication Design: Telling Your Brand Story",
      excerpt:
        "Master the art of visual communication to create compelling brand narratives that connect with your audience and drive engagement.",
      author: "Marcus Johnson",
      date: "December 28, 2023",
      category: "Branding Strategy",
      readTime: "6 min read",
      image: "🎭",
    },
  ];

  const categories = [
    "All Posts",
    "Technology Solutions",
    "Branding Strategy",
    "Educational Services",
    "Business Development",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary-600 via-secondary-700 to-secondary-800 px-4 py-24 min-h-[80vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/hero-main.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        {/* Tech Animation Overlay */}
        <div className="absolute inset-0">
          {/* Animated Grid Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="grid grid-cols-12 gap-4 h-full">
              {Array.from({ length: 48 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-primary-400 animate-pulse"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: "3s",
                  }}
                ></div>
              ))}
            </div>
          </div>

          {/* Floating Tech Elements */}
          <div
            className="absolute top-20 left-20 animate-bounce"
            style={{ animationDelay: "0.5s", animationDuration: "4s" }}
          >
            <div className="w-8 h-8 bg-primary-500 rounded-full opacity-60"></div>
          </div>
          <div
            className="absolute top-32 right-32 animate-bounce"
            style={{ animationDelay: "1.5s", animationDuration: "3.5s" }}
          >
            <div className="w-6 h-6 bg-primary-400 rounded-full opacity-60"></div>
          </div>
          <div
            className="absolute bottom-40 left-32 animate-bounce"
            style={{ animationDelay: "2.5s", animationDuration: "4.5s" }}
          >
            <div className="w-4 h-4 bg-primary-600 rounded-full opacity-60"></div>
          </div>
          <div
            className="absolute bottom-20 right-20 animate-bounce"
            style={{ animationDelay: "3.5s", animationDuration: "3s" }}
          >
            <div className="w-10 h-10 bg-primary-500 rounded-full opacity-60"></div>
          </div>

          {/* Circuit Pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <defs>
                <pattern
                  id="circuit"
                  x="0"
                  y="0"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M0 0h10v10M5 0v10"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    className="text-primary-400"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#circuit)" />
            </svg>
          </div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary-600/90 via-secondary-700/85 to-secondary-800/90"></div>

        {/* Content */}
        <div className="relative mx-auto max-w-7xl z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6 inline-flex items-center rounded-full bg-white/20 backdrop-blur-sm px-4 py-2 text-sm font-semibold text-white">
              <span className="mr-2 text-primary-300">✓</span>
              Knowledge Hub
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Vernat Hub <span className="text-primary-300">Blog</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Expert insights, strategies, and thought leadership on technology
              solutions, branding, educational services, and business
              development across Africa.
            </p>

            {/* Tech Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-300 mb-2">
                  50+
                </div>
                <div className="text-gray-300">Expert Articles</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-300 mb-2">
                  10K+
                </div>
                <div className="text-gray-300">Monthly Readers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-300 mb-2">
                  4
                </div>
                <div className="text-gray-300">Core Expertise Areas</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="bg-white border-b">
        <div className="container-custom py-6">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  index === 0
                    ? "bg-primary-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-8">
                  <div className="text-4xl mb-4">{post.image}</div>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-sm text-primary-600 font-semibold">
                      {post.category}
                    </span>
                    <span className="text-sm text-gray-500">
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {post.author.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {post.author}
                        </p>
                        <p className="text-xs text-gray-500">{post.date}</p>
                      </div>
                    </div>
                    <Link
                      to={`/blog/${post.id}`}
                      className="text-primary-600 hover:text-primary-700 font-semibold text-sm"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-white px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-12 text-white text-center shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
            <div className="relative">
              <div className="mb-4 inline-flex items-center rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
                <span className="mr-2 text-white">✓</span>
                Stay Connected
              </div>
              <h2 className="text-4xl font-bold mb-6">Stay Updated</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
                Get the latest insights on innovation, technology trends, and
                business strategies delivered to your inbox weekly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white text-lg"
                />
                <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-xl transition-all duration-300 hover:-translate-y-1 text-lg">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="bg-gradient-to-br from-secondary-50 to-white px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="mb-4 inline-flex items-center rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-600">
              <span className="mr-2 text-primary-600">✓</span>
              Free Resources
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-secondary-600 mb-6">
              Featured Resources
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Download our free resources to accelerate your innovation journey
              and business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-2xl p-8 shadow-xl text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
              <div className="text-5xl mb-6">🚀</div>
              <h3 className="text-xl font-bold text-secondary-600 mb-4">
                Digital Transformation Guide
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Comprehensive guide to digital transformation strategies for
                African businesses and organizations.
              </p>
              <button className="w-full rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-primary-700 hover:-translate-y-1">
                Download Free
              </button>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-xl text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
              <div className="text-5xl mb-6">🎨</div>
              <h3 className="text-xl font-bold text-secondary-600 mb-4">
                Brand Identity Toolkit
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Essential templates and frameworks for creating compelling brand
                identities and visual communications.
              </p>
              <button className="w-full rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-primary-700 hover:-translate-y-1">
                Download Free
              </button>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-xl text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
              <div className="text-5xl mb-6">💡</div>
              <h3 className="text-xl font-bold text-secondary-600 mb-4">
                Business Development Framework
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Step-by-step framework for scaling businesses and developing
                sustainable growth strategies.
              </p>
              <button className="w-full rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-primary-700 hover:-translate-y-1">
                Download Free
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

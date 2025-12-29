// app/page.tsx
import Image from "next/image";
import { Star, Check, ArrowRight } from "lucide-react";

const themes = [
  {
    title: "Avada",
    category: "WordPress Theme",
    rating: 5,
    sales: "800k+",
    image: "https://dummyimage.com/600x400/111827/ffffff&text=Avada",
    link: "https://themeforest.net/?ref=YOUR_AFFILIATE",
  },
  {
    title: "Porto",
    category: "Bootstrap Template",
    rating: 5,
    sales: "120k+",
    image: "https://dummyimage.com/600x400/111827/ffffff&text=Porto",
    link: "https://themeforest.net/?ref=YOUR_AFFILIATE",
  },
  {
    title: "Tailwind UI Kit",
    category: "Tailwind CSS",
    rating: 5,
    sales: "50k+",
    image: "https://dummyimage.com/600x400/111827/ffffff&text=Tailwind+UI",
    link: "https://themeforest.net/?ref=YOUR_AFFILIATE",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* HERO */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Premium Website Templates
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            WordPress, Bootstrap & Tailwind themes from top creators on ThemeForest.
            Build faster, look professional.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <a
              href="https://themeforest.net/category/wordpress?ref=YOUR_AFFILIATE"
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-semibold flex items-center gap-2"
            >
              Browse Themes <ArrowRight size={18} />
            </a>
            <a
              href="#popular"
              className="px-8 py-4 border border-gray-600 rounded-xl hover:bg-white/10"
            >
              View Best Seller
            </a>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {["WordPress Themes", "Bootstrap Templates", "Tailwind UI Kits"].map(
              (item) => (
                <div
                  key={item}
                  className="p-8 rounded-2xl border hover:shadow-xl transition"
                >
                  <h3 className="text-xl font-semibold">{item}</h3>
                  <p className="mt-3 text-gray-600">
                    High-quality templates ready for production websites.
                  </p>
                  <a
                    href="wordpress"
                    className="inline-block mt-5 text-emerald-600 font-medium"
                  >
                    Explore →
                  </a>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* POPULAR THEMES */}
      <section id="popular" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center">
            Best Seller on ThemeForest
          </h2>
          <div className="grid md:grid-cols-3 gap-10 mt-12">
            {themes.map((theme) => (
              <div
                key={theme.title}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition overflow-hidden"
              >
                <img
                  src={theme.image}
                  alt={theme.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{theme.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {theme.category}
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    {[...Array(theme.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-yellow-400" />
                    ))}
                    <span className="text-sm text-gray-500">
                      {theme.sales} sales
                    </span>
                  </div>
                  <a
                    href={theme.link}
                    className="mt-6 inline-block w-full text-center px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800"
                  >
                    View on ThemeForest
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center">
            Why Choose ThemeForest?
          </h2>
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {["Quality checked by Envato", "Lifetime updates", "Professional support", "Millions of trusted users"].map(
              (item) => (
                <div key={item} className="flex gap-3 items-start">
                  <Check className="text-emerald-500 mt-1" />
                  <p className="text-gray-700">{item}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white py-20 text-center">
        <h2 className="text-3xl font-bold">Ready to Build Faster?</h2>
        <p className="mt-4 text-gray-300">
          Choose premium themes trusted by developers worldwide.
        </p>
        <a
          href="https://themeforest.net/?ref=YOUR_AFFILIATE"
          className="inline-block mt-8 px-10 py-4 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-semibold"
        >
          Browse Premium Themes
        </a>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-sm text-gray-500">
        <p>
          © {new Date().getFullYear()} Theme Affiliate Landing Page. All rights reserved.
        </p>
        <p className="mt-2 max-w-xl mx-auto">
          This site contains affiliate links. We may earn a commission at no extra
          cost to you.
        </p>
      </footer>
    </main>
  );
}

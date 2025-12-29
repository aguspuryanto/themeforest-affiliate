import { Star, ArrowRight } from "lucide-react";

const wpThemes = [
  {
    title: "Avada",
    desc: "Best-selling multipurpose WordPress theme",
    rating: 5,
    sales: "800k+",
    image: "https://dummyimage.com/600x400/0f172a/ffffff&text=Avada+WP",
    link: "https://themeforest.net/item/avada-responsive-multipurpose-theme/2833226?ref=YOUR_AFFILIATE",
  },
  {
    title: "Enfold",
    desc: "Clean & flexible WordPress theme",
    rating: 5,
    sales: "250k+",
    image: "https://dummyimage.com/600x400/0f172a/ffffff&text=Enfold",
    link: "https://themeforest.net/item/enfold-responsive-multipurpose-theme/4519990?ref=YOUR_AFFILIATE",
  },
  {
    title: "The7",
    desc: "Highly customizable WordPress theme",
    rating: 5,
    sales: "300k+",
    image: "https://dummyimage.com/600x400/0f172a/ffffff&text=The7",
    link: "https://themeforest.net/item/the7-responsive-multipurpose-wordpress-theme/5556590?ref=YOUR_AFFILIATE",
  },
];

export const metadata = {
  title: "Best WordPress Themes",
  description:
    "Explore best-selling WordPress themes from ThemeForest for business, portfolio, and e-commerce websites.",
};

export default function WordPressThemesPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* HERO */}
      <section className="bg-gradient-to-br from-emerald-600 to-emerald-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-bold">
            Best WordPress Themes
          </h1>
          <p className="mt-4 text-lg text-emerald-50 max-w-2xl">
            Discover premium WordPress themes for business, portfolio, e‑commerce,
            and personal websites.
          </p>
          <a
            href="https://themeforest.net/category/wordpress?ref=YOUR_AFFILIATE"
            className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-black/20 hover:bg-black/30 rounded-xl font-semibold"
          >
            Browse All WordPress Themes <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* THEME LIST */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center">
            Popular WordPress Themes
          </h2>
          <div className="grid md:grid-cols-3 gap-10 mt-12">
            {wpThemes.map((theme) => (
              <div
                key={theme.title}
                className="border rounded-2xl overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={theme.image}
                  alt={theme.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{theme.title}</h3>
                  <p className="text-gray-600 text-sm mt-2">{theme.desc}</p>
                  <div className="flex items-center gap-2 mt-4">
                    {[...Array(theme.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-yellow-400" />
                    ))}
                    <span className="text-sm text-gray-500">
                      {theme.sales} sales
                    </span>
                  </div>
                  <a
                    href={theme.link}
                    className="mt-6 inline-block w-full text-center px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700"
                  >
                    View on ThemeForest
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white py-20 text-center">
        <h2 className="text-3xl font-bold">Build Your WordPress Site Faster</h2>
        <p className="mt-4 text-gray-300">
          Choose trusted WordPress themes used by millions worldwide.
        </p>
        <a
          href="https://themeforest.net/category/wordpress?ref=YOUR_AFFILIATE"
          className="inline-block mt-8 px-10 py-4 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-semibold"
        >
          Explore WordPress Themes
        </a>
      </section>
    </main>
  );
}
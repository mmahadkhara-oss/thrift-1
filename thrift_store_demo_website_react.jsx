export default function ThriftStoreDemo() {
  const products = [
    {
      name: 'Vintage Denim Jacket',
      price: '$28',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop'
    },
    {
      name: 'Oversized Graphic Tee',
      price: '$16',
      image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1200&auto=format&fit=crop'
    },
    {
      name: 'Retro Hoodie',
      price: '$24',
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop'
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-100 text-black font-sans">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600&auto=format&fit=crop"
          alt="Thrift Store"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Retro Vault
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto mb-8">
            Sustainable fashion, rare finds, and vintage pieces curated just for you.
          </p>
          <button className="bg-white text-black px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl hover:scale-105 transition-transform">
            Shop Collection
          </button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-6 md:px-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-bold">Featured Drops</h2>
            <p className="text-gray-600 mt-2">Fresh vintage arrivals every week.</p>
          </div>
          <button className="border border-black px-5 py-2 rounded-xl hover:bg-black hover:text-white transition">
            View All
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-300"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-80 w-full object-cover"
              />

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{item.name}</h3>
                  <span className="font-bold">{item.price}</span>
                </div>

                <button className="mt-5 w-full bg-black text-white py-3 rounded-xl hover:opacity-90 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-black text-white py-20 px-6 md:px-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop"
            alt="Vintage fashion"
            className="rounded-3xl shadow-2xl"
          />

          <div>
            <h2 className="text-4xl font-bold mb-6">Why Thrift?</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Thrifting is more than fashion — it’s a lifestyle. Discover unique styles while reducing waste and supporting sustainable shopping.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 p-5 rounded-2xl">
                <h3 className="text-2xl font-bold">500+</h3>
                <p className="text-gray-400">Vintage Pieces</p>
              </div>

              <div className="bg-white/10 p-5 rounded-2xl">
                <h3 className="text-2xl font-bold">New</h3>
                <p className="text-gray-400">Weekly Drops</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
        <p className="text-gray-600 mb-8 max-w-xl mx-auto">
          Join our mailing list to get notified about exclusive thrift drops and discounts.
        </p>

        <div className="max-w-xl mx-auto flex flex-col md:flex-row gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-5 py-4 rounded-2xl border border-gray-300 outline-none"
          />

          <button className="bg-black text-white px-8 py-4 rounded-2xl hover:opacity-90 transition">
            Subscribe
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-gray-400 py-10 text-center">
        <h3 className="text-2xl text-white font-bold mb-3">Retro Vault</h3>
        <p>© 2026 Retro Vault Thrift Store. All rights reserved.</p>
      </footer>
    </div>
  );
}

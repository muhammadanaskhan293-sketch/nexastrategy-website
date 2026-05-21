export default function PortfolioWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Hero Section */}
      <section className="bg-black text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Scale Your Amazon Brand With Smart Growth Strategies
            </h1>
            <p className="text-lg text-gray-300 mb-6">
              Helping Amazon brands grow through PPC management, listing optimization, SEO, and full account management.
            </p>
            <div className="flex gap-4">
              <a
                href="#contact"
                className="bg-white text-black px-6 py-3 rounded-2xl font-semibold shadow-lg"
              >
                Book a Free Audit
              </a>
              <a
                href="#services"
                className="border border-white px-6 py-3 rounded-2xl"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="bg-gray-900 p-8 rounded-3xl shadow-2xl">
            <h2 className="text-2xl font-semibold mb-4">Why Brands Work With Us</h2>
            <ul className="space-y-4 text-gray-300">
              <li>✔ Amazon PPC Management</li>
              <li>✔ Listing Optimization & SEO</li>
              <li>✔ Amazon Storefront Design</li>
              <li>✔ Catalog & Inventory Management</li>
              <li>✔ Mobile Conversion Optimization</li>
              <li>✔ Full Amazon Account Management</li>
            </ul>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">About AmzNexa Strategy</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            At AmzNexa Strategy, we help Amazon private label brands improve visibility, increase conversions, and scale profitably. From PPC campaigns to listing optimization and complete account management, we focus on strategies that drive real business growth.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">Our Services</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Amazon PPC",
                desc: "Strategic PPC campaigns focused on profitable scaling and lower wasted ad spend.",
              },
              {
                title: "Listing Optimization",
                desc: "SEO-focused titles, bullet points, A+ Content, and conversion-driven product images.",
              },
              {
                title: "Account Management",
                desc: "Complete Amazon account handling including catalog, inventory, and growth strategy.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition"
              >
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="bg-black text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-14">Results & Impact</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900 rounded-3xl p-8">
              <h3 className="text-5xl font-bold mb-3">2X</h3>
              <p className="text-gray-300">Increase in CTR after listing optimization</p>
            </div>

            <div className="bg-gray-900 rounded-3xl p-8">
              <h3 className="text-5xl font-bold mb-3">35%</h3>
              <p className="text-gray-300">Reduction in wasted PPC spend</p>
            </div>

            <div className="bg-gray-900 rounded-3xl p-8">
              <h3 className="text-5xl font-bold mb-3">24/7</h3>
              <p className="text-gray-300">Dedicated support for Amazon brands</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let’s Grow Your Amazon Brand</h2>
          <p className="text-lg text-gray-700 mb-8">
            Want a free audit or quick suggestions for your Amazon listings and PPC performance?
          </p>

          <div className="bg-white rounded-3xl p-10 shadow-lg border border-gray-200">
            <p className="text-xl font-semibold mb-4">Contact</p>
            <p className="text-gray-700 mb-2">📧 anas@nexastrategy.agency</p>
            <p className="text-gray-700 mb-6">🌐 nexastrategy.agency</p>

            <a
              href="mailto:anas@nexastrategy.agency"
              className="bg-black text-white px-8 py-3 rounded-2xl inline-block"
            >
              Contact Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

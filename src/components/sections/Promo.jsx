import { promos } from "../../data/content";

const ClockIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const Promo = () => {
  return (
    <section
      id="promo"
      className="py-20 relative"
      style={{
        background: 'linear-gradient(135deg, rgba(8, 145, 178, 0.1) 0%, rgba(240, 253, 250, 1) 50%, rgba(245, 158, 11, 0.1) 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Promo Spesial Bulan Ini
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto" style={{ color: '#6B7280' }}>
            Jangan lewatkan kesempatan untuk tampil lebih percaya diri
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {promos.map((promo, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-xl relative overflow-hidden"
            >
              {/* Badge */}
              {promo.badge && (
                <div className="absolute top-4 right-4">
                  <span
                    className="text-white px-3 py-1 rounded-full text-sm font-bold"
                    style={{ backgroundColor: '#F59E0B' }}
                  >
                    {promo.badge}
                  </span>
                </div>
              )}

              {/* Title */}
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#0F172A' }}>
                {promo.title}
              </h3>

              {/* Includes */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-500 mb-2">Termasuk:</p>
                <p className="font-medium" style={{ color: '#0F172A' }}>{promo.includes}</p>
              </div>

              {/* Pricing */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-gray-400 line-through text-lg">
                    {promo.originalPrice}
                  </span>
                  {promo.savings && (
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-sm font-medium">
                      Hemat {promo.savings}
                    </span>
                  )}
                </div>
                <p className="text-4xl font-bold" style={{ color: '#0891B2' }}>{promo.promoPrice}</p>
              </div>

              {/* Note */}
              {promo.note && (
                <p className="text-sm text-gray-500 mb-4 italic">{promo.note}</p>
              )}

              {/* Validity */}
              {promo.validUntil && (
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                  <ClockIcon />
                  <span>Berlaku hingga {promo.validUntil}</span>
                </div>
              )}

              {/* CTA */}
              <button
                className="w-full text-white px-5 py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                style={{ backgroundColor: '#0891B2' }}
              >
                Klaim Promo
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promo;

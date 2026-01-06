import { promos } from "../../data/content";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import Icon from "../ui/Icons";

export const Promo = () => {
  return (
    <section id="promo" className="py-20 promo-bg relative">
      <Container className="relative z-10">
        <SectionHeader
          title="Promo Spesial Bulan Ini"
          subtitle="Jangan lewatkan kesempatan untuk tampil lebih percaya diri"
        />

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {promos.map((promo, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-xl relative overflow-hidden"
            >
              {/* Badge */}
              {promo.badge && (
                <div className="absolute top-4 right-4">
                  <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-bold">
                    {promo.badge}
                  </span>
                </div>
              )}

              {/* Title */}
              <h3 className="text-2xl font-bold text-secondary mb-4">
                {promo.title}
              </h3>

              {/* Includes */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-500 mb-2">Termasuk:</p>
                <p className="font-medium text-secondary">{promo.includes}</p>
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
                <p className="text-4xl font-bold text-primary">{promo.promoPrice}</p>
              </div>

              {/* Note */}
              {promo.note && (
                <p className="text-sm text-gray-500 mb-4 italic">{promo.note}</p>
              )}

              {/* Validity */}
              {promo.validUntil && (
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                  <Icon name="clock" className="w-4 h-4" />
                  <span>Berlaku hingga {promo.validUntil}</span>
                </div>
              )}

              {/* CTA */}
              <Button variant="primary" className="w-full">
                Klaim Promo
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Promo;

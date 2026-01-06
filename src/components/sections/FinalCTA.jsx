import { brand } from "../../data/content";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Icon from "../ui/Icons";

export const FinalCTA = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-teal" />
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1600&h=800&fit=crop"
          alt="Dental clinic"
          className="w-full h-full object-cover"
        />
      </div>

      <Container className="relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Siap Memiliki Senyum Impian?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Konsultasi pertama GRATIS untuk pasien baru
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#hero-form")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              <Button variant="primary" size="lg">
                Booking Sekarang
              </Button>
            </a>
            <a
              href={`https://wa.me/${brand.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="white" size="lg" icon="whatsapp">
                Chat via WhatsApp
              </Button>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/80">
            <a
              href={`tel:${brand.phone}`}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Icon name="phone" className="w-5 h-5" />
              <span>Telepon langsung {brand.phone}</span>
            </a>
            <a
              href={`https://wa.me/${brand.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Icon name="whatsapp" className="w-5 h-5" />
              <span>{brand.whatsapp}</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FinalCTA;

import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import Icon from "../ui/Icons";

const tourHighlights = [
  {
    title: "Ruang Tunggu",
    description: "Area nyaman dengan AC, WiFi gratis, dan minuman welcome",
  },
  {
    title: "Ruang Perawatan",
    description: "Modern dengan dental chair terbaru dan TV di langit-langit",
  },
  {
    title: "Sterilization Center",
    description: "Standar sterilisasi setara rumah sakit",
  },
  {
    title: "Kids Zone",
    description: "Area bermain khusus untuk anak-anak",
  },
  {
    title: "Ruang Konsultasi",
    description: "Private room untuk diskusi treatment plan",
  },
];

export const VirtualTour = () => {
  return (
    <section className="py-20 bg-background">
      <Container>
        <SectionHeader
          title="Intip Fasilitas Kami"
          subtitle="Ruangan modern, nyaman, dan steril"
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Virtual Tour Container */}
          <div className="lg:col-span-2">
            <div className="virtual-tour-container">
              {/* Placeholder for virtual tour */}
              <div className="text-center p-8">
                <div className="w-24 h-24 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Icon name="play" className="w-12 h-12 text-primary ml-1" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-2">
                  Virtual Tour 360°
                </h3>
                <p className="text-gray-600 mb-6">
                  Jelajahi klinik kami secara virtual
                </p>
                <Button variant="secondary">
                  Mulai Tur Virtual
                </Button>
              </div>

              {/* Decorative image overlay */}
              <div className="absolute inset-0 opacity-20">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&h=800&fit=crop"
                  alt="Dental clinic interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-secondary mb-4">
              Fasilitas Unggulan
            </h3>

            {tourHighlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold text-sm">{index + 1}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-secondary">{highlight.title}</h4>
                  <p className="text-sm text-gray-500">{highlight.description}</p>
                </div>
              </div>
            ))}

            <div className="pt-4">
              <Button variant="outline" className="w-full">
                Ingin lihat langsung? Jadwalkan kunjungan
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default VirtualTour;

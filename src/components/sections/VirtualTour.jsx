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

const PlayIcon = () => (
  <svg className="w-12 h-12 ml-1" fill="currentColor" viewBox="0 0 20 20" style={{ color: '#0891B2' }}>
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
  </svg>
);

export const VirtualTour = () => {
  return (
    <section className="py-20" style={{ backgroundColor: '#F0FDFA' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Intip Fasilitas Kami
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto" style={{ color: '#6B7280' }}>
            Ruangan modern, nyaman, dan steril
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Virtual Tour Container */}
          <div className="lg:col-span-2">
            <div
              className="relative rounded-3xl overflow-hidden min-h-[400px] flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(8, 145, 178, 0.1) 0%, rgba(240, 253, 250, 1) 100%)'
              }}
            >
              {/* Decorative image overlay */}
              <div className="absolute inset-0 opacity-20">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&h=800&fit=crop"
                  alt="Dental clinic interior"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 text-center p-8">
                <div className="w-24 h-24 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <PlayIcon />
                </div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: '#0F172A' }}>
                  Virtual Tour 360°
                </h3>
                <p className="text-gray-600 mb-6">
                  Jelajahi klinik kami secara virtual
                </p>
                <button
                  className="text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                  style={{ backgroundColor: '#0F172A' }}
                >
                  Mulai Tur Virtual
                </button>
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4" style={{ color: '#0F172A' }}>
              Fasilitas Unggulan
            </h3>

            {tourHighlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow flex items-start gap-3"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: 'rgba(8, 145, 178, 0.1)' }}
                >
                  <span className="font-bold text-sm" style={{ color: '#0891B2' }}>{index + 1}</span>
                </div>
                <div>
                  <h4 className="font-semibold" style={{ color: '#0F172A' }}>{highlight.title}</h4>
                  <p className="text-sm text-gray-500">{highlight.description}</p>
                </div>
              </div>
            ))}

            <div className="pt-4">
              <button
                className="w-full px-5 py-3 rounded-xl font-semibold transition-all border-2"
                style={{ borderColor: '#0891B2', color: '#0891B2' }}
              >
                Ingin lihat langsung? Jadwalkan kunjungan
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualTour;

import { doctors } from "../../data/content";

export const Doctors = () => {
  return (
    <section id="dokter" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Ditangani oleh yang Terbaik di Bidangnya
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto" style={{ color: '#6B7280' }}>
            15 dokter gigi spesialis dengan total pengalaman lebih dari 150 tahun
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full aspect-square object-cover transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-lg mb-1" style={{ color: '#0F172A' }}>
                  {doctor.name}
                </h3>
                <p className="text-sm font-medium mb-3" style={{ color: '#0891B2' }}>
                  {doctor.specialization}
                </p>

                <div className="space-y-2 text-sm mb-4" style={{ color: '#4B5563' }}>
                  <p>
                    <span className="font-medium">Pendidikan:</span> {doctor.education}
                  </p>
                  <p>
                    <span className="font-medium">Pengalaman:</span> {doctor.experience}
                  </p>
                  <p>
                    <span className="font-medium">Fokus:</span> {doctor.focus}
                  </p>
                  {doctor.languages && (
                    <p>
                      <span className="font-medium">Bahasa:</span> {doctor.languages}
                    </p>
                  )}
                  {doctor.certification && (
                    <div
                      className="rounded-lg p-2 mt-2"
                      style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }}
                    >
                      <p className="text-xs font-medium" style={{ color: '#D97706' }}>
                        {doctor.certification}
                      </p>
                    </div>
                  )}
                </div>

                {/* Quote */}
                <blockquote
                  className="pl-4 italic text-sm"
                  style={{ borderLeft: '4px solid #0891B2', color: '#6B7280' }}
                >
                  "{doctor.quote}"
                </blockquote>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            className="px-8 py-4 rounded-xl font-semibold transition-all border-2 hover:-translate-y-0.5"
            style={{ borderColor: '#0891B2', color: '#0891B2' }}
          >
            Lihat Semua 15 Dokter Kami
          </button>
        </div>
      </div>
    </section>
  );
};

export default Doctors;

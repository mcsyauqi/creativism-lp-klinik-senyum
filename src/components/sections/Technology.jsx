import { technologies } from "../../data/content";

const CheckIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#0891B2' }}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const Technology = () => {
  return (
    <section id="teknologi" className="py-20" style={{ backgroundColor: '#F0FDFA' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Teknologi Terdepan untuk Kenyamanan Anda
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto" style={{ color: '#6B7280' }}>
            Investasi kami pada teknologi adalah investasi untuk pengalaman Anda yang lebih baik
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={tech.image}
                  alt={tech.name}
                  className="w-full aspect-video object-cover transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-4 left-4 right-4 text-white font-bold text-lg">
                  {tech.name}
                </h3>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#4B5563' }}>
                  {tech.description}
                </p>

                {/* Benefit */}
                <div
                  className="flex items-start gap-3 rounded-xl p-4"
                  style={{ backgroundColor: 'rgba(8, 145, 178, 0.08)' }}
                >
                  <CheckIcon />
                  <p className="text-sm font-medium" style={{ color: '#0891B2' }}>{tech.benefit}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;

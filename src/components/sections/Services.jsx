import { useState } from "react";
import { serviceCategories } from "../../data/content";

const ToothIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#0891B2' }}>
    <path d="M12 2C9.5 2 7.5 3.5 7 5.5C6.5 7.5 5 8 4 9C3 10 2.5 12 3 14C3.5 16 4.5 20 6 22C7 22 8 19 9 17C9.5 16 10.5 15.5 12 15.5C13.5 15.5 14.5 16 15 17C16 19 17 22 18 22C19.5 20 20.5 16 21 14C21.5 12 21 10 20 9C19 8 17.5 7.5 17 5.5C16.5 3.5 14.5 2 12 2Z" />
  </svg>
);

export const Services = () => {
  const [activeTab, setActiveTab] = useState(serviceCategories[0].id);

  const activeCategory = serviceCategories.find((cat) => cat.id === activeTab);

  return (
    <section id="layanan" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Layanan Lengkap untuk Kesehatan Gigi Anda
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto" style={{ color: '#6B7280' }}>
            Dari perawatan rutin hingga transformasi senyum total
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {serviceCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-5 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === category.id
                  ? "text-white shadow-lg"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
              style={activeTab === category.id ? { backgroundColor: '#0891B2' } : { color: '#4B5563' }}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeCategory?.services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              {/* Service Header */}
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: 'rgba(8, 145, 178, 0.1)' }}
                >
                  <ToothIcon />
                </div>
                <div>
                  <h3 className="text-lg font-bold leading-tight" style={{ color: '#0F172A' }}>
                    {service.name}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed mb-4" style={{ color: '#4B5563' }}>
                {service.description}
              </p>

              {/* Details */}
              <div className="space-y-2 border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span style={{ color: '#6B7280' }}>Durasi:</span>
                  <span className="font-medium" style={{ color: '#0F172A' }}>
                    {service.duration}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span style={{ color: '#6B7280' }}>Harga:</span>
                  <span className="font-semibold" style={{ color: '#0891B2' }}>{service.price}</span>
                </div>
                {service.technology && (
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: '#6B7280' }}>Teknologi:</span>
                    <span className="font-medium text-right" style={{ color: '#0F172A' }}>
                      {service.technology}
                    </span>
                  </div>
                )}
                {service.warranty && (
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: '#6B7280' }}>Garansi:</span>
                    <span className="font-medium" style={{ color: '#0F172A' }}>
                      {service.warranty}
                    </span>
                  </div>
                )}
                {service.recommendation && (
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: '#6B7280' }}>Rekomendasi:</span>
                    <span className="font-medium" style={{ color: '#0F172A' }}>
                      {service.recommendation}
                    </span>
                  </div>
                )}
                {service.certification && (
                  <div
                    className="mt-3 rounded-lg p-2"
                    style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }}
                  >
                    <p className="text-xs font-medium text-center" style={{ color: '#D97706' }}>
                      {service.certification}
                    </p>
                  </div>
                )}
                {service.note && (
                  <p className="text-xs italic mt-2" style={{ color: '#6B7280' }}>{service.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

import { useState } from "react";
import { serviceCategories } from "../../data/content";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Icon from "../ui/Icons";

export const Services = () => {
  const [activeTab, setActiveTab] = useState(serviceCategories[0].id);

  const activeCategory = serviceCategories.find((cat) => cat.id === activeTab);

  return (
    <section id="layanan" className="py-20 bg-white">
      <Container>
        <SectionHeader
          title="Layanan Lengkap untuk Kesehatan Gigi Anda"
          subtitle="Dari perawatan rutin hingga transformasi senyum total"
        />

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {serviceCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === category.id
                  ? "bg-primary text-white shadow-lg"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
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
              className="service-card bg-background border border-gray-100"
            >
              {/* Service Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon name="tooth" className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-secondary leading-tight">
                    {service.name}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              {/* Details */}
              <div className="space-y-2 border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Durasi:</span>
                  <span className="font-medium text-secondary">
                    {service.duration}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Harga:</span>
                  <span className="font-semibold text-primary">{service.price}</span>
                </div>
                {service.technology && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Teknologi:</span>
                    <span className="font-medium text-secondary text-right">
                      {service.technology}
                    </span>
                  </div>
                )}
                {service.warranty && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Garansi:</span>
                    <span className="font-medium text-secondary">
                      {service.warranty}
                    </span>
                  </div>
                )}
                {service.recommendation && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Rekomendasi:</span>
                    <span className="font-medium text-secondary">
                      {service.recommendation}
                    </span>
                  </div>
                )}
                {service.certification && (
                  <div className="mt-3 bg-accent/10 rounded-lg p-2">
                    <p className="text-xs font-medium text-accent text-center">
                      {service.certification}
                    </p>
                  </div>
                )}
                {service.note && (
                  <p className="text-xs text-gray-500 italic mt-2">{service.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;

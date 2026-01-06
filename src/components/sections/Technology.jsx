import { technologies } from "../../data/content";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Icon from "../ui/Icons";

export const Technology = () => {
  return (
    <section id="teknologi" className="py-20 bg-background">
      <Container>
        <SectionHeader
          title="Teknologi Terdepan untuk Kenyamanan Anda"
          subtitle="Investasi kami pada teknologi adalah investasi untuk pengalaman Anda yang lebih baik"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="tech-card bg-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={tech.image}
                  alt={tech.name}
                  className="w-full aspect-video object-cover transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <h3 className="absolute bottom-4 left-4 right-4 text-white font-bold text-lg">
                  {tech.name}
                </h3>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {tech.description}
                </p>

                {/* Benefit */}
                <div className="flex items-start gap-3 bg-primary/5 rounded-xl p-4">
                  <Icon name="check" className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-sm font-medium text-primary">{tech.benefit}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Technology;

import { painPoints } from "../../data/content";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Icon from "../ui/Icons";

export const Empathy = () => {
  return (
    <section className="py-20 bg-gradient-subtle">
      <Container>
        <SectionHeader
          title="Kami Paham Kekhawatiran Anda"
          subtitle="Dan kami sudah menyiapkan solusinya"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="mb-6">
                <Icon name={point.icon} className="w-20 h-20" />
              </div>

              {/* Problem */}
              <h3 className="text-2xl font-bold text-secondary mb-4">
                {point.problem}
              </h3>

              {/* Solution */}
              <p className="text-gray-600 leading-relaxed mb-6">{point.solution}</p>

              {/* Stat */}
              <div className="bg-primary/5 rounded-xl p-4">
                <p className="text-sm font-medium text-primary">{point.stat}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Empathy;

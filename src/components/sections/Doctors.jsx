import { doctors } from "../../data/content";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";

export const Doctors = () => {
  return (
    <section id="dokter" className="py-20 bg-white">
      <Container>
        <SectionHeader
          title="Ditangani oleh yang Terbaik di Bidangnya"
          subtitle="15 dokter gigi spesialis dengan total pengalaman lebih dari 150 tahun"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="doctor-card bg-white shadow-lg hover:shadow-xl transition-all duration-300"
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
                <h3 className="font-bold text-secondary text-lg mb-1">
                  {doctor.name}
                </h3>
                <p className="text-primary text-sm font-medium mb-3">
                  {doctor.specialization}
                </p>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p>
                    <span className="font-medium">Pendidikan:</span>{" "}
                    {doctor.education}
                  </p>
                  <p>
                    <span className="font-medium">Pengalaman:</span>{" "}
                    {doctor.experience}
                  </p>
                  <p>
                    <span className="font-medium">Fokus:</span> {doctor.focus}
                  </p>
                  {doctor.languages && (
                    <p>
                      <span className="font-medium">Bahasa:</span>{" "}
                      {doctor.languages}
                    </p>
                  )}
                  {doctor.certification && (
                    <div className="bg-accent/10 rounded-lg p-2 mt-2">
                      <p className="text-xs font-medium text-accent">
                        {doctor.certification}
                      </p>
                    </div>
                  )}
                </div>

                {/* Quote */}
                <blockquote className="border-l-4 border-primary pl-4 italic text-gray-500 text-sm">
                  "{doctor.quote}"
                </blockquote>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Lihat Semua 15 Dokter Kami
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default Doctors;

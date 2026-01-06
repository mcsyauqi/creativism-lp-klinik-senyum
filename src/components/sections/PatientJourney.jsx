import { patientJourney } from "../../data/content";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Icon from "../ui/Icons";

const stepIcons = {
  1: "calendar",
  2: "building",
  3: "stethoscope",
  4: "clipboard",
  5: "tooth",
  6: "heart",
};

export const PatientJourney = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <SectionHeader
          title="Pengalaman yang Menyenangkan dari Awal hingga Akhir"
        />

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Horizontal Line */}
            <div className="absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-primary via-teal-400 to-primary rounded-full" />

            {/* Steps */}
            <div className="grid grid-cols-6 gap-4">
              {patientJourney.map((step, index) => (
                <div key={index} className="relative">
                  {/* Step Number & Icon */}
                  <div className="flex flex-col items-center mb-8">
                    <div className="w-32 h-32 bg-white rounded-2xl shadow-lg flex flex-col items-center justify-center border-4 border-primary relative z-10">
                      <span className="absolute -top-3 -right-3 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {step.step}
                      </span>
                      <Icon
                        name={stepIcons[step.step]}
                        className="w-10 h-10 text-primary"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {step.time}
                    </span>
                    <h4 className="font-bold text-secondary mt-3 mb-2">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute top-0 bottom-0 left-8 w-1 bg-gradient-to-b from-primary via-teal-400 to-primary rounded-full" />

            {/* Steps */}
            <div className="space-y-8">
              {patientJourney.map((step, index) => (
                <div key={index} className="relative flex gap-6">
                  {/* Icon */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 bg-white rounded-xl shadow-lg flex items-center justify-center border-2 border-primary">
                      <Icon
                        name={stepIcons[step.step]}
                        className="w-8 h-8 text-primary"
                      />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-accent text-white rounded-full flex items-center justify-center font-bold text-xs">
                      {step.step}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white rounded-2xl p-5 shadow-lg">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {step.time}
                    </span>
                    <h4 className="font-bold text-secondary mt-3 mb-2 text-lg">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PatientJourney;

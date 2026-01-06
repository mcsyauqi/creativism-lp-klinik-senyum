import { patientJourney } from "../../data/content";

const CalendarIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#0891B2' }}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const BuildingIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#0891B2' }}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const StethoscopeIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#0891B2' }}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const ClipboardIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#0891B2' }}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
  </svg>
);

const ToothIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#0891B2' }}>
    <path d="M12 2C9.5 2 7.5 3.5 7 5.5C6.5 7.5 5 8 4 9C3 10 2.5 12 3 14C3.5 16 4.5 20 6 22C7 22 8 19 9 17C9.5 16 10.5 15.5 12 15.5C13.5 15.5 14.5 16 15 17C16 19 17 22 18 22C19.5 20 20.5 16 21 14C21.5 12 21 10 20 9C19 8 17.5 7.5 17 5.5C16.5 3.5 14.5 2 12 2Z" />
  </svg>
);

const HeartIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#0891B2' }}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const stepIcons = {
  1: <CalendarIcon />,
  2: <BuildingIcon />,
  3: <StethoscopeIcon />,
  4: <ClipboardIcon />,
  5: <ToothIcon />,
  6: <HeartIcon />,
};

export const PatientJourney = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Pengalaman yang Menyenangkan dari Awal hingga Akhir
          </h2>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Horizontal Line */}
            <div
              className="absolute top-16 left-0 right-0 h-1 rounded-full"
              style={{ background: 'linear-gradient(to right, #0891B2, #2DD4BF, #0891B2)' }}
            />

            {/* Steps */}
            <div className="grid grid-cols-6 gap-4">
              {patientJourney.map((step, index) => (
                <div key={index} className="relative">
                  {/* Step Number & Icon */}
                  <div className="flex flex-col items-center mb-8">
                    <div
                      className="w-32 h-32 bg-white rounded-2xl shadow-lg flex flex-col items-center justify-center border-4 relative z-10"
                      style={{ borderColor: '#0891B2' }}
                    >
                      <span
                        className="absolute -top-3 -right-3 w-8 h-8 text-white rounded-full flex items-center justify-center font-bold text-sm"
                        style={{ backgroundColor: '#F59E0B' }}
                      >
                        {step.step}
                      </span>
                      {stepIcons[step.step]}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <span
                      className="text-xs font-medium px-2 py-1 rounded-full"
                      style={{ backgroundColor: 'rgba(8, 145, 178, 0.1)', color: '#0891B2' }}
                    >
                      {step.time}
                    </span>
                    <h4 className="font-bold mt-3 mb-2" style={{ color: '#0F172A' }}>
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
            <div
              className="absolute top-0 bottom-0 left-8 w-1 rounded-full"
              style={{ background: 'linear-gradient(to bottom, #0891B2, #2DD4BF, #0891B2)' }}
            />

            {/* Steps */}
            <div className="space-y-8">
              {patientJourney.map((step, index) => (
                <div key={index} className="relative flex gap-6">
                  {/* Icon */}
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className="w-16 h-16 bg-white rounded-xl shadow-lg flex items-center justify-center border-2"
                      style={{ borderColor: '#0891B2' }}
                    >
                      {stepIcons[step.step]}
                    </div>
                    <span
                      className="absolute -top-2 -right-2 w-6 h-6 text-white rounded-full flex items-center justify-center font-bold text-xs"
                      style={{ backgroundColor: '#F59E0B' }}
                    >
                      {step.step}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white rounded-2xl p-5 shadow-lg">
                    <span
                      className="text-xs font-medium px-2 py-1 rounded-full"
                      style={{ backgroundColor: 'rgba(8, 145, 178, 0.1)', color: '#0891B2' }}
                    >
                      {step.time}
                    </span>
                    <h4 className="font-bold mt-3 mb-2 text-lg" style={{ color: '#0F172A' }}>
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
      </div>
    </section>
  );
};

export default PatientJourney;

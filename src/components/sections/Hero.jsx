import { useForm } from "react-hook-form";
import { brand, trustIndicators, serviceOptions } from "../../data/content";

const iconMap = {
  shield: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  users: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  star: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
  clock: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

export const Hero = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const message = `Halo, saya ingin booking konsultasi:%0A%0ANama: ${data.name}%0AWhatsApp: ${data.phone}%0ALayanan: ${data.service}%0ATanggal: ${data.date}`;
    window.open(`https://wa.me/${brand.whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section
      id="booking"
      className="min-h-screen pt-24 pb-16 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #F0FDFA 0%, #E0F7FA 50%, #F0FDFA 100%)' }}
    >
      {/* Background decorations */}
      <div
        className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: '#0891B2' }}
      />
      <div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: '#F59E0B' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ color: '#0F172A' }}>
              Senyum Percaya Diri{" "}
              <span style={{ color: '#0891B2' }}>Dimulai di Sini</span>
            </h1>

            <p className="text-lg md:text-xl mb-8 leading-relaxed" style={{ color: '#4B5563' }}>
              Perawatan gigi modern dengan teknologi terkini, dokter berpengalaman,
              dan sentuhan hangat yang membuat Anda nyaman. Kami di sini untuk
              mengubah pengalaman ke dokter gigi menjadi menyenangkan.
            </p>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {trustIndicators.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(8, 145, 178, 0.1)', color: '#0891B2' }}
                  >
                    {iconMap[item.icon]}
                  </div>
                  <span className="text-sm font-semibold leading-tight" style={{ color: '#0F172A' }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Mobile CTA */}
            <div className="lg:hidden">
              <a
                href="#booking-form"
                className="block w-full text-center text-white py-4 rounded-xl font-semibold text-lg shadow-lg"
                style={{ backgroundColor: '#F59E0B' }}
              >
                Booking Sekarang - GRATIS Konsultasi
              </a>
            </div>
          </div>

          {/* Right Content - Booking Form */}
          <div className="order-1 lg:order-2" id="booking-form">
            <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold mb-2" style={{ color: '#0F172A' }}>
                  Booking Online
                </h2>
                <p style={{ color: '#6B7280' }}>Jadwalkan kunjungan Anda sekarang</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Name Field */}
                <div>
                  <label className="form-label">Nama Lengkap</label>
                  <input
                    type="text"
                    className={`form-input ${errors.name ? "border-red-500" : ""}`}
                    placeholder="Masukkan nama lengkap"
                    {...register("name", { required: "Nama wajib diisi" })}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Phone Field */}
                <div>
                  <label className="form-label">Nomor WhatsApp</label>
                  <input
                    type="tel"
                    className={`form-input ${errors.phone ? "border-red-500" : ""}`}
                    placeholder="08xx-xxxx-xxxx"
                    {...register("phone", {
                      required: "Nomor WhatsApp wajib diisi",
                      pattern: {
                        value: /^[0-9+\-\s]+$/,
                        message: "Format nomor tidak valid",
                      },
                    })}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                {/* Service Field */}
                <div>
                  <label className="form-label">Pilih Layanan</label>
                  <select
                    className={`form-input ${errors.service ? "border-red-500" : ""}`}
                    {...register("service", { required: "Pilih layanan" })}
                  >
                    <option value="">Pilih layanan...</option>
                    {serviceOptions.map((option, index) => (
                      <option key={index} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="text-red-500 text-sm mt-1">{errors.service.message}</p>
                  )}
                </div>

                {/* Date Field */}
                <div>
                  <label className="form-label">Tanggal Preferensi</label>
                  <input
                    type="date"
                    className={`form-input ${errors.date ? "border-red-500" : ""}`}
                    min={new Date().toISOString().split("T")[0]}
                    {...register("date", { required: "Pilih tanggal" })}
                  />
                  {errors.date && (
                    <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                  style={{ backgroundColor: '#F59E0B' }}
                >
                  Booking Sekarang - GRATIS Konsultasi
                </button>
              </form>

              <p className="text-center text-sm mt-4" style={{ color: '#6B7280' }}>
                Konfirmasi via WhatsApp dalam 30 menit
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

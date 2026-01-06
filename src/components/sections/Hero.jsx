import { useForm } from "react-hook-form";
import { brand, trustIndicators, serviceOptions } from "../../data/content";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Icon from "../ui/Icons";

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
    <section className="min-h-screen pt-24 pb-12 bg-gradient-hero relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary leading-tight mb-6">
              Senyum Percaya Diri{" "}
              <span className="text-primary">Dimulai di Sini</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Perawatan gigi modern dengan teknologi terkini, dokter berpengalaman,
              dan sentuhan hangat yang membuat Anda nyaman. Kami di sini untuk
              mengubah pengalaman ke dokter gigi menjadi menyenangkan.
            </p>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {trustIndicators.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white rounded-xl p-3 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon name={item.icon} className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-secondary leading-tight">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Mobile CTA */}
            <div className="lg:hidden">
              <Button variant="primary" size="lg" className="w-full">
                Booking Sekarang - GRATIS Konsultasi
              </Button>
            </div>
          </div>

          {/* Right Content - Booking Form */}
          <div className="order-1 lg:order-2">
            <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 animate-float">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-secondary mb-2">
                  Booking Online
                </h2>
                <p className="text-gray-500">Jadwalkan kunjungan Anda sekarang</p>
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
                    <p className="text-red-500 text-sm mt-1">
                      {errors.service.message}
                    </p>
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
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Booking Sekarang - GRATIS Konsultasi
                </Button>
              </form>

              <p className="text-center text-sm text-gray-500 mt-4">
                Konfirmasi via WhatsApp dalam 30 menit
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;

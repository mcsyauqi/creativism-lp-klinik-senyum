import { testimonials } from "../../data/content";

const StarIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" style={{ color: '#F59E0B' }}>
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const PlayIcon = () => (
  <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 20 20" style={{ color: '#0891B2' }}>
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#0891B2' }}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export const Testimonials = () => {
  const featuredTestimonial = testimonials.find((t) => t.type === "video");
  const textTestimonials = testimonials.filter((t) => t.type === "text");

  return (
    <section id="testimoni" className="py-20" style={{ backgroundColor: '#F0FDFA' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Cerita Nyata dari Pasien Kami
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Video Testimonial */}
          {featuredTestimonial && (
            <div className="lg:row-span-2">
              <div className="rounded-3xl overflow-hidden shadow-xl h-full bg-white">
                <div className="relative">
                  <img
                    src={featuredTestimonial.thumbnail}
                    alt={featuredTestimonial.name}
                    className="w-full aspect-video object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Play Button */}
                  <button
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                    aria-label="Play video"
                  >
                    <PlayIcon />
                  </button>

                  {/* Duration Badge */}
                  <span className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    {featuredTestimonial.videoDuration}
                  </span>
                </div>

                <div className="p-6 bg-white">
                  <blockquote className="text-gray-600 italic text-lg mb-4">
                    "{featuredTestimonial.quote}"
                  </blockquote>
                  <div>
                    <p className="font-bold" style={{ color: '#0F172A' }}>
                      {featuredTestimonial.name}, {featuredTestimonial.age}
                    </p>
                    <p className="text-sm text-gray-500">
                      {featuredTestimonial.treatment}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Text Testimonials */}
          <div className="space-y-6">
            {textTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>

                <blockquote className="text-gray-600 mb-4">
                  "{testimonial.quote}"
                </blockquote>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold" style={{ color: '#0F172A' }}>
                      {testimonial.name}
                      {testimonial.age && `, ${testimonial.age}`}
                    </p>
                    <p className="text-sm text-gray-500">{testimonial.treatment}</p>
                  </div>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(8, 145, 178, 0.1)' }}
                  >
                    <CheckIcon />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

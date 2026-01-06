import { testimonials } from "../../data/content";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Icon from "../ui/Icons";

export const Testimonials = () => {
  const featuredTestimonial = testimonials.find((t) => t.type === "video");
  const textTestimonials = testimonials.filter((t) => t.type === "text");

  return (
    <section id="testimoni" className="py-20 bg-background">
      <Container>
        <SectionHeader
          title="Cerita Nyata dari Pasien Kami"
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Video Testimonial */}
          {featuredTestimonial && (
            <div className="lg:row-span-2">
              <div className="video-testimonial rounded-3xl overflow-hidden shadow-xl h-full">
                <div className="relative">
                  <img
                    src={featuredTestimonial.thumbnail}
                    alt={featuredTestimonial.name}
                    className="w-full aspect-video object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Play Button */}
                  <button className="play-button" aria-label="Play video">
                    <Icon name="play" className="w-8 h-8 text-primary ml-1" />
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
                    <p className="font-bold text-secondary">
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
                    <Icon key={i} name="starSolid" className="w-5 h-5 text-accent" />
                  ))}
                </div>

                <blockquote className="text-gray-600 mb-4">
                  "{testimonial.quote}"
                </blockquote>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-secondary">
                      {testimonial.name}
                      {testimonial.age && `, ${testimonial.age}`}
                    </p>
                    <p className="text-sm text-gray-500">{testimonial.treatment}</p>
                  </div>
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="check" className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;

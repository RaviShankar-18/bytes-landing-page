import { useState } from "react";
import { ChevronRight } from "lucide-react";
import TestimonialCard from "./TestimonialCard";

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      testimonial:
        "I've been a movie lover all my life, and I've used almost every streaming app out there. But this platform genuinely feels like it's designed for people who love cinema, not just watch it. The interface is stunning — smooth transitions, bold visuals, and that cinematic dark mode make browsing a joy. What truly amazed me is the recommendation system. It doesn't just suggest random titles; it curates stories that match my exact taste.",
      name: "Arjun Mehta",
      location: "India",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
    },
    {
      testimonial:
        "This platform has completely changed how I approach learning. The case studies are practical and engaging. I can apply what I learn immediately in my work. The user experience is seamless and the content quality is outstanding.",
      name: "Sarah Johnson",
      location: "USA",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop",
    },
    {
      testimonial:
        "As a developer, I appreciate the technical depth of the content. The full-stack case studies are exactly what I needed to level up my skills. The platform is intuitive and the learning path is well structured.",
      name: "Michael Chen",
      location: "Singapore",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop",
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section className="bg-black py-20 px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-white text-5xl font-bold mb-4">
            What others are saying!
          </h2>
          <p className="text-gray-400 text-lg">
            See why thousands are calling it the future of learning.
          </p>
        </div>

        <div className="relative">
          <TestimonialCard {...testimonials[currentIndex]} />

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-700 bg-opacity-50 hover:bg-opacity-70 text-white p-4 rounded-full transition"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition ${
                index === currentIndex
                  ? "bg-cyan-400"
                  : "bg-gray-600 hover:bg-gray-500"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

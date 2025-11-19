function TestimonialCard({ testimonial, name, location, image }) {
  return (
    <div className="relative max-w-6xl mx-auto">
      {/* Image - positioned first */}
      <div className="flex justify-end">
        <img
          src={image}
          alt={name}
          className="w-96 h-[500px] object-cover rounded-lg"
        />
      </div>

      {/* Testimonial Text - overlapping the image */}
      <div className="absolute left-5 top-1/2 -translate-y-1/2 w-2/3 bg-gray-800 bg-opacity-90 rounded-lg p-8 border border-gray-700 border-opacity-30 backdrop-blur-sm">
        <p className="text-gray-300 text-lg leading-relaxed mb-6">
          "{testimonial}"
        </p>
        <p className="text-white font-semibold">
          {name} | <span className="text-gray-400 font-normal">{location}</span>
        </p>
      </div>
    </div>
  );
}

export default TestimonialCard;

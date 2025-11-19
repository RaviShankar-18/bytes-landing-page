function CourseCard({ image, title, duration, description }) {
  return (
    <div className="bg-gray-800 bg-opacity-50 rounded-lg overflow-hidden border border-gray-700 border-opacity-30">
      <div className="h-64 bg-gray-900">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="p-6">
        <h3 className="text-white text-2xl font-bold mb-2">{title}</h3>
        <p className="text-cyan-400 text-lg mb-4">{duration}</p>
        <p className="text-gray-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default CourseCard;

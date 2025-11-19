function StepCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-gray-800 bg-opacity-50 rounded-lg p-8 text-center border border-gray-700 border-opacity-30">
      <div className="flex justify-center mb-4">
        <Icon className="w-10 h-10 text-cyan-400" />
      </div>
      <h3 className="text-white text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

export default StepCard;

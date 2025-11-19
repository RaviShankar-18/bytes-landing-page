function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-gray-800 bg-opacity-50 rounded-lg p-6 text-center border border-gray-700 border-opacity-30">
      <div className="flex justify-center mb-3">
        <Icon className="w-8 h-8 text-cyan-400" />
      </div>
      <h3 className="text-white text-lg font-semibold mb-2">{title}</h3>
      {description && <p className="text-gray-400 text-sm">{description}</p>}
    </div>
  );
}

export default FeatureCard;

function PricingCard({ plan, price, buttonText, isHighlighted }) {
  return (
    <div
      className={`rounded-2xl p-6 text-center flex flex-col justify-between h-[220px] ${
        isHighlighted
          ? "bg-teal-900 bg-opacity-25 border border-teal-700"
          : "bg-slate-800 bg-opacity-50 border border-slate-700"
      }`}
    >
      <div>
        <p className="text-gray-400 text-xs uppercase tracking-wider mb-6">
          {plan}
        </p>
        <p className="text-white text-3xl font-bold">{price}</p>
      </div>
      <button
        className={`mt-4 px-6 py-2.5 rounded-lg text-sm font-semibold transition ${
          isHighlighted
            ? "bg-cyan-400 text-black hover:bg-cyan-300"
            : "border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black"
        }`}
      >
        {buttonText}
      </button>
    </div>
  );
}

export default PricingCard;

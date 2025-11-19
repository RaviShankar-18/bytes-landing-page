function LearnMore({ text = "Learn More ›" }) {
  return (
    <button className="px-8 py-3 bg-transparent border border-white text-white rounded font-semibold hover:bg-white hover:text-black transition">
      {text}
    </button>
  );
}

export default LearnMore;

function CurveLine() {
  return (
    <svg
      width="180"
      height="180"
      viewBox="0 0 180 180"
      className="absolute left-1/2 -translate-x-1/2 -bottom-8 opacity-30"
    >
      <path
        d="M 40 30 Q 90 90 40 150"
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="2"
        fill="none"
      />
      <circle
        cx="80"
        cy="90"
        r="25"
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M 40 150 L 55 165"
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

export default CurveLine;

function FooterSection({ title, children }) {
  return (
    <div>
      <h3 className="text-white text-xl font-semibold mb-6">{title}</h3>
      {children}
    </div>
  );
}

export default FooterSection;

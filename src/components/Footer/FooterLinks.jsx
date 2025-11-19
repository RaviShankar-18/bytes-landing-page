function FooterLinks({ links }) {
  return (
    <ul className="space-y-3">
      {links.map((link, index) => (
        <li key={index}>
          <a href={link.href} className="hover:text-white">
            {link.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default FooterLinks;

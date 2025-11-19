import FooterSection from "./FooterSection";
import FooterLinks from "./FooterLinks";
import FooterContact from "./FooterContact";

function Footer() {
  const mainLinks = [
    { text: "Home", href: "#" },
    { text: "Discover", href: "#" },
    { text: "Genres", href: "#" },
    { text: "Categories", href: "#" },
    { text: "Pricing", href: "#" },
    { text: "Blogs", href: "#" },
  ];

  const resourceLinks = [
    { text: "Case-studies", href: "#" },
    { text: "About us", href: "#" },
    { text: "Contact us", href: "#" },
    { text: "Support", href: "#" },
    { text: "Feedback", href: "#" },
  ];

  const socialLinks = [
    { text: "LinkedIn", href: "#" },
    { text: "YouTube", href: "#" },
    { text: "Instagram", href: "#" },
    { text: "X", href: "#" },
    { text: "Facebook", href: "#" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h2 className="text-white text-3xl font-bold mb-6">Bytes</h2>
            <p className="text-sm mb-4">Bytes © 2025. All rights reserved.</p>
            <div className="text-sm">
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
              <span className="mx-2">|</span>
              <a href="#" className="hover:text-white">
                Terms & Conditions
              </a>
            </div>
          </div>

          <FooterSection title="Links">
            <FooterLinks links={mainLinks} />
          </FooterSection>

          <FooterSection title="Resources">
            <FooterLinks links={resourceLinks} />
          </FooterSection>

          <FooterSection title="Socials">
            <FooterLinks links={socialLinks} />
            <FooterContact
              phone="+91-877-904-6547"
              email="byteshelp@gmail.com"
            />
          </FooterSection>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

function FooterContact({ phone, email }) {
  return (
    <div className="mt-6">
      <p className="text-sm mb-2">Phone number:</p>
      <p className="text-white mb-4">{phone}</p>

      <p className="text-sm mb-2">Email id:</p>
      <p className="text-white">{email}</p>
    </div>
  );
}

export default FooterContact;

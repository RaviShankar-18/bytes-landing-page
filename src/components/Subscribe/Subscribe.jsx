import { useState } from "react";

function Subscribe() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email submitted:", email);
  };

  return (
    <section className="bg-black py-20 px-16">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-white text-4xl font-bold mb-4">
          Subscribe to Bytes
        </h2>
        <p className="text-gray-400 text-lg mb-8">
          Get notification on new uploads, news, events & more.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="email"
            placeholder="Enter your email id"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-6 py-4 bg-gray-800 bg-opacity-50 border border-gray-700 border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
            required
          />
          <button
            type="submit"
            className="px-8 py-3 bg-cyan-400 text-black font-semibold rounded-lg hover:bg-cyan-500 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}

export default Subscribe;

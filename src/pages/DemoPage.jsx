import Header from "../components/Header";
import Footer from "../components/Footer";

function DemoPage() {
  return (
    <>
      <Header />

      <section className="px-10 py-20 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Book a Free Demo
        </h1>

        <p className="text-gray-600 mb-10 text-center">
          See how Ryze can help automate your workflows and scale your business.
        </p>

        <form className="space-y-6">
          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Email Address
            </label>
            <input
              type="email"
              placeholder="john@company.com"
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Company Name
            </label>
            <input
              type="text"
              placeholder="Your Company"
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Message (Optional)
            </label>
            <textarea
              rows="4"
              placeholder="Tell us what you're looking for..."
              className="w-full border px-4 py-2 rounded"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition"
          >
            Request Demo
          </button>
        </form>
      </section>

      <Footer />
    </>
  );
}

export default DemoPage;

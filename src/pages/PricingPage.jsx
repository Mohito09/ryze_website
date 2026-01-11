import Header from "../components/Header";
import Footer from "../components/Footer";

function PricingPage() {
  return (
    <>
      <Header />

      <section className="px-10 py-20">
        <h1 className="text-4xl font-bold mb-6">
          Choose a plan that fits your needs
        </h1>

        <p className="text-gray-600 max-w-2xl mb-10">
          Flexible pricing plans designed for startups, teams,
          and enterprises.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2">Starter</h3>
            <p className="text-3xl font-bold mb-4">Free</p>
            <p className="text-gray-600">For individuals getting started</p>
          </div>

          <div className="border p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2">Pro</h3>
            <p className="text-3xl font-bold mb-4">$29/mo</p>
            <p className="text-gray-600">For growing teams</p>
          </div>

          <div className="border p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
            <p className="text-3xl font-bold mb-4">Custom</p>
            <p className="text-gray-600">For large organizations</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default PricingPage;

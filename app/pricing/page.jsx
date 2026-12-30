import Header from "../components/Header";
import Pricing from "../components/Pricing";
import Waitlist from "../components/Waitlist";
import Footer from "../components/Footer";

export const metadata = {
  title: "Pricing - Fulcrum",
  description:
    "One toolkit, your billing rhythm. Choose the half-yearly plan or special inaugural yearly pricing for the first 100 stores.",
};

export default function PricingPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Pricing />
        <Waitlist />
      </main>

      <Footer />
    </>
  );
}

import Image from "next/image";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Products from "./Components/Products";
import Values from "./Components/Values";
import US from "./Components/US";
// import Testimonials from "./Components/Testimonials";
import Newsletter from "./Components/Newsletter";
import SearchComponent from "./Components/Search";
import PassionCoffee from "./Components/Passion";
import Footer from "./Components/footer";
// import Footer from "./Components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-primary">
      <Header />
      <Hero />
      <SearchComponent />
      <Products />
      <PassionCoffee />

      <Footer />
    </main>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Menu from "./components/Menu";
import Offers from "./components/Offers";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import OrderForm from "./components/OrderForm";
import Locations from "./components/Locations";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-brand-black selection:bg-brand-red selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <Menu />
        <Offers />
        <About />
        <Testimonials />
        <OrderForm />
        <Locations />
      </main>

      <Footer />
    </div>
  );
}

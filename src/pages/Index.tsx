import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Differentials from "@/components/Differentials";
import History from "@/components/History";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Differentials />
        <History />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default Index;

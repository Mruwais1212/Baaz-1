import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Categories from "@/components/Categories";
import UpcomingBookings from "@/components/UpcomingBookings";
import ServiceProviders from "@/components/ServiceProviders";
import AdvancedFeatures from "@/components/AdvancedFeatures";
import WhatWeProvide from "@/components/WhatWeProvide";
import Hackathon from "@/components/Hackathon";
import Webinar from "@/components/Webinar";
import Community from "@/components/Community";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Categories />
        <UpcomingBookings />
        <ServiceProviders />
        <AdvancedFeatures />
        <WhatWeProvide />
        <Hackathon />
        <Webinar />
        <Community />
        <Faq />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
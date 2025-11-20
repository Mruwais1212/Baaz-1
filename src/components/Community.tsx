import { Button } from "./ui/button";

const Community = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-work text-brand-blue mb-4">
          Join India’s First Professional Communities
        </h2>
        <p className="text-gray-700 mb-4">Community Member</p>
        <p className="text-5xl font-bold text-brand-blue mb-12">180+</p>
        <div className="max-w-5xl mx-auto mb-12">
          <img src="/placeholder.svg" alt="Community" className="rounded-lg shadow-lg w-full h-auto" />
        </div>
        <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 text-white">Join a Community</Button>
      </div>
    </section>
  );
};

export default Community;
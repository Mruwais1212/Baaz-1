import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { MadeWithDyad } from "./made-with-dyad";
import { Facebook, Twitter, Linkedin, Instagram, Send } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold font-work mb-6">
              The Future of Business: How Multi-Platform Ventures Are Changing the Game
            </h3>
            <h4 className="text-lg font-semibold mb-2">Subscribe our Newsletter</h4>
            <div className="relative max-w-sm">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 placeholder-white/70 rounded-full py-3 pl-4 pr-12 h-12"
              />
              <Button type="submit" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white text-brand-blue hover:bg-gray-200">
                <Send size={20} />
              </Button>
            </div>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/70 hover:text-white">About us</a></li>
              <li><a href="#" className="text-white/70 hover:text-white">Contact us</a></li>
              <li><a href="#" className="text-white/70 hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="text-white/70 hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="text-white/70 hover:text-white">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-white/70">
              <li>0555472570</li>
              <li>info2030@pbs.sa</li>
              <li>King Salman Rd, Al Aarid, Riyadh 13331</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-white/70">&copy; {new Date().getFullYear()} BAAZ. All Rights Reserved.</p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-white/70 hover:text-white"><Facebook size={20} /></a>
            <a href="#" className="text-white/70 hover:text-white"><Twitter size={20} /></a>
            <a href="#" className="text-white/70 hover:text-white"><Linkedin size={20} /></a>
            <a href="#" className="text-white/70 hover:text-white"><Instagram size={20} /></a>
          </div>
        </div>
      </div>
      <MadeWithDyad />
    </footer>
  );
};

export default Footer;
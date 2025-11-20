import { Search, Menu, Bell, User } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Link } from "react-router-dom";

const Header = () => {
  const navLinks = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Bookings", path: "/bookings" },
    { name: "My Bookings", path: "#" },
    { name: "Service Provider", path: "#" },
    { name: "Provider Request", path: "#" },
  ];

  return (
    <header className="bg-brand-blue text-white sticky top-0 z-40 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="text-3xl font-bold font-work">
            BAAZ
          </Link>
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link to={link.path} key={link.name} className="hover:text-brand-gold transition-colors text-sm font-medium">
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
            <Button className="bg-white text-brand-blue hover:bg-gray-200">My Profile</Button>
          </div>
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-brand-blue text-white border-l-0">
                <nav className="flex flex-col space-y-4 mt-8">
                  {navLinks.map((link) => (
                    <Link to={link.path} key={link.name} className="hover:text-brand-gold transition-colors">
                      {link.name}
                    </Link>
                  ))}
                  <Button variant="outline" className="text-white border-white hover:bg-white hover:text-brand-blue">
                    My Profile
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
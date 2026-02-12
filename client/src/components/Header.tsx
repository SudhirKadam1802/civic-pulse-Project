import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger
} from "@/components/ui/drawer";

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [navLinks, setNavLinks] = useState([
    { title: "Home", path: "/" },
    { title: "About", path: "/about" },
    { title: "Privacy", path: "/privacy" },
    { title: "Terms", path: "/terms" },
    { title: "Contact", path: "/contact" }
  ]);

  useEffect(() => {
    const role = localStorage.getItem("role");

    let updatedLinks = [
      { title: "Home", path: "/" },
      { title: "About", path: "/about" },
      { title: "Privacy", path: "/privacy" },
      { title: "Terms", path: "/terms" },
      { title: "Track Complaint", path: "/track-complaint" },
      { title: "Contact", path: "/contact" }
    ];

    if (role === "admin") {
      // Admin: Show admin dashboard only
      updatedLinks.push({ title: "Admin Dashboard", path: "/admin" });
    } else if (isAuthenticated) {
      // Authenticated normal user: Show complaints & feedbacks
      updatedLinks.splice(3, 0, // insert after Privacy
        { title: "Complaints", path: "/user-complaints" },
        { title: "Feedbacks", path: "/user-feedbacks" }
      );
    }
    setNavLinks(updatedLinks);
  }, [isAuthenticated]);

  return (
    <header className="bg-white shadow-sm">
      <div className="civic-container py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-civic-blue rounded-full p-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
          </div>
          <span className="text-2xl font-bold text-civic-blue">Civic Pulse</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-gray-600 hover:text-civic-blue"
            >
              {link.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-gray-600 hidden sm:inline">
                Hello, {user?.name}
              </span>
              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={logout}
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button variant="outline" className="flex items-center gap-2">
                <User size={16} />
                <span className="hidden sm:inline">Login</span>
              </Button>
            </Link>
          )}

          {/* Mobile menu button */}
          <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
            <DrawerTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu size={24} />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="h-[80vh]">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Menu</h2>
                  <DrawerClose asChild>
                    <Button variant="ghost" size="icon">
                      <X size={24} />
                    </Button>
                  </DrawerClose>
                </div>
                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="text-lg font-medium py-2 hover:text-civic-blue"
                      onClick={() => setIsDrawerOpen(false)}
                    >
                      {link.title}
                    </Link>
                  ))}
                </nav>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  );
};

export default Header;
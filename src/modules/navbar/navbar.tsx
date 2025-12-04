import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Users, Settings, Power } from "lucide-react";
import DentalLoadingSpinner from "../loading/loading.module";
import { secureStorage } from "../../services/securestorage.service";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [userName, setUserName] = useState("")
  const navigate = useNavigate();
  const profileRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleProfile = () => setProfileOpen(!profileOpen);

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      secureStorage.clear();
      navigate("/login");
    }, 750);
  };

  // const openSettings = () => navigate("/settings");

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = secureStorage.get("account");
      if (!storedUser) return;

      try {
        const user = JSON.parse(storedUser);
        setUserName(user?.displayName || "User");
      } catch (error) {
        console.error(error);
      }
    };

    window.addEventListener('storage', handleStorageChange);

    handleStorageChange();

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);



  return (
    <>
      {/* Full-page loader overlay */}
      <DentalLoadingSpinner show={isLoggingOut} overlayOpacity={0.8} />

      <nav className="bg-blue-600 text-white shadow-md relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-xl font-bold">Dental CliniQueue</Link>

            <div className="hidden md:flex space-x-6 items-center">
              <div ref={profileRef} className="relative">
                <button
                  onClick={toggleProfile}
                  className="hover:text-gray-200 font-semibold flex items-center gap-2 focus:outline-none"
                >
                  <Users className="w-5 h-5" /> {userName}
                </button>

                {profileOpen && (
                  <div
                    className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg z-50"
                    onMouseLeave={() => setProfileOpen(false)}
                  >
                    <Link
                      to={`/profile`}
                      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      <Users className="w-4 h-4 text-gray-700" /> Profile
                    </Link>

                    {/* <button
                      onClick={openSettings}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      <Settings className="w-4 h-4 text-gray-700" /> Settings
                    </button> */}

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      <Power className="w-4 h-4 text-red-600" /> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              className="md:hidden p-2 rounded hover:bg-blue-700 flex items-center gap-2"
              onClick={toggleMenu}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div ref={mobileMenuRef} className="md:hidden bg-blue-700 px-4 py-3 space-y-2">
            <div className="border-t border-blue-500 pt-2">
              <Link
                to={`/profile`}
                className="hover:text-gray-200 flex items-center gap-2"
                onClick={() => setMenuOpen(false)}
              >
                <Users className="w-5 h-5" /> {userName}
              </Link>

              {/* <button
                onClick={openSettings}
                className="w-full text-left hover:text-gray-200 flex items-center gap-2 mt-1"
              >
                <Settings className="w-5 h-5" /> Settings
              </button> */}

              <button
                onClick={handleLogout}
                className="w-full text-left hover:text-gray-200 flex items-center gap-2 mt-1"
              >
                <Power className="w-5 h-5 text-red-600" /> Logout
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

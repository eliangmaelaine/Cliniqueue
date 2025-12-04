import { useState } from "react";
import { User, Lock, Settings as SettingsIcon, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ModalService from "../../modules/modal/modal";

export default function Settings() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [username, setUsername] = useState("Stephen");
  const [email, setEmail] = useState("stephen@example.com");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [clinicName, setClinicName] = useState("CliniQueue Dental Clinic");
  const [clinicAddress, setClinicAddress] = useState("123 Main St, Bohol");
  const [notifications, setNotifications] = useState(true);

  const handleSaveChanges = () => {
    // Replace with API call
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Back to Home */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-4"
        >
          <Home className="w-5 h-5 mr-2" /> Back to Home
        </button>

        {/* Header */}
        <header className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-green-700">
            Settings
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your account, clinic preferences, and security settings.
          </p>
        </header>

        {/* Settings Cards */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile Info */}
          <div className="bg-white shadow-md rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-800">Profile Info</h3>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Username</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Account Security */}
          <div className="bg-white shadow-md rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Lock className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-800">Account Security</h3>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">New Password</label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Confirm Password</label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Clinic Preferences */}
          <div className="bg-white shadow-md rounded-xl p-6 space-y-4 md:col-span-2">
            <div className="flex items-center gap-2 mb-2">
              <SettingsIcon className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-800">Clinic Preferences</h3>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Clinic Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={clinicName}
                onChange={(e) => setClinicName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Clinic Address</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={clinicAddress}
                onChange={(e) => setClinicAddress(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="w-4 h-4 accent-green-600"
              />
              <label className="text-gray-700">Enable Appointment Notifications</label>
            </div>
          </div>
        </div>

        {/* Save Changes Button */}
        <div className="flex justify-end mt-4">
          <button
            onClick={handleSaveChanges}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Save Changes
          </button>
        </div>

        {/* Success Modal */}
        {isModalOpen && (
          <ModalService
            header="Settings Updated"
            bodyText="Your account and clinic settings have been successfully updated."
            buttonText="Got it!"
            onButtonClick={() => setIsModalOpen(false)}
            onClose={() => setIsModalOpen(false)}
            readonly={false}
          />
        )}
      </div>
    </div>
  );
}

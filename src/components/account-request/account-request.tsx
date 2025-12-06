import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginBgImage from "../../assets/images/loginbg.png";
import DentalLoadingSpinner from "../../modules/loading/loading.module";
import ModalService from "../../modules/modal/modal";
import { RequestInternalAccess } from "../../services/user.service";
import { Check, AlertTriangle } from "lucide-react";

export default function RequestAccount() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalIcon, setModalIcon] = useState<React.ReactNode | null>(null);
  const [modalContent, setModalContent] = useState({
    header: "",
    subHeader: "",
    bodyText: ""
  });

  //Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateEmail = (value: string) => {
    setEmail(value);

    if (!value.includes("@")) {
      setEmailError("Invalid email: missing '@' symbol.");
      return;
    }

    if (!emailRegex.test(value)) {
      setEmailError("Invalid email format.");
    } else {
      setEmailError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (emailError || !email) {
      setFormError("Please fix the errors before submitting.");
      return;
    }

    setIsLoading(true);

    // API request - sends email to backend and stops loading after response
    try {
      const response = await RequestInternalAccess({ email });
      setIsLoading(false);

      if (response.requestSent) {
        setModalContent({
          header: "Request Already Sent",
          subHeader: "You have already submitted a request",
          bodyText:
            "Please wait for an administrator to review your previous request. You will receive an email once it's approved."
        });
        setModalIcon(<AlertTriangle className="w-12 h-12 text-yellow-500" />);
      } else {
        setModalContent({
          header: "Request Submitted!",
          subHeader: "Your account request was received.",
          bodyText:
            "An administrator will review your request shortly. You will receive an email once your account is approved."
        });
        setModalIcon(<Check className="w-12 h-12 text-green-500" />);
      }

      setShowModal(true);
    } catch (err) {
      setIsLoading(false);
      setFormError("Request failed. Please try again.");
    }
  };

  const handleModalContinue = () => {
    setShowModal(false);
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">

      {isLoading && <DentalLoadingSpinner show={isLoading} />}

      {showModal && (
        <ModalService
          header={modalContent.header}
          subHeader={modalContent.subHeader}
          bodyText={modalContent.bodyText}
          buttonText="Continue"
          onButtonClick={handleModalContinue}
          onClose={() => setShowModal(false)}
          icon={modalIcon} // <- pass icon here
        />
      )}

      <div
        className="absolute md:left-0 md:bottom-0 md:h-full md:w-1/2 w-full h-1/2 bg-cover bg-center opacity-90"
        style={{ backgroundImage: `url(${loginBgImage})` }}
      />

      <div className="absolute left-0 top-0 h-full w-full md:w-1/2 bg-gradient-to-r from-white/70 to-transparent" />

      <div className="relative z-10 bg-white shadow-2xl rounded-2xl p-8 md:p-10 w-11/12 md:w-full max-w-lg border border-gray-200 mt-auto md:mt-0 mb-8 md:mb-0">

        <h1 className="text-3xl font-extrabold text-blue-700 text-center mb-2">
          Dental CliniQueue
        </h1>

        <p className="text-gray-600 text-center mb-8 text-lg">
          Request Account Access
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* EMAIL */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-lg">
              Email
            </label>
            <input
              type="email"
              className="w-full border border-gray-300 rounded-xl px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => validateEmail(e.target.value)}
              required
            />
            {emailError && (
              <p className="text-red-600 text-sm mt-1">{emailError}</p>
            )}
          </div>

          {/* FORM ERROR */}
          {formError && (
            <p className="text-center text-red-600 text-sm">{formError}</p>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-lg transition duration-200 shadow disabled:bg-gray-400"
            disabled={!!emailError || !email}
          >
            Submit Request
          </button>
        </form>

        <div className="text-center mt-4 text-gray-600 text-base">
          <span>Already have an account? </span>
          <a href="/login" className="text-blue-600 hover:underline font-medium">
            Sign in
          </a>
        </div>
      </div>
    </div>
  );
}

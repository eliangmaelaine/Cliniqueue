import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  Home as HomeIcon,
  Calendar,
  Heart,
  FileText,
  Users,
  Edit2,
  BriefcaseMedical,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import ModalService from "../../modules/modal/modal";
import DentalLoadingSpinner from "../../modules/loading/loading.module";
import {
  GetInternalUserData,
  UpdateInternalUserData,
} from "../../services/user.service";
import { IUser } from "../../interfaces/user.interface";
import { secureStorage } from "../../services/securestorage.service";

export default function Profile() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const _userId = secureStorage.get("accountId");
  const userId = _userId ? JSON.parse(_userId) : null;

  const [user, setUser] = useState<IUser | null>(null);

  const [editableUser, setEditableUser] = useState<IUser>({
    id: "",
    displayName: "",
    name: "",
    gender: "",
    dob: "",
    bloodType: "",
    address: "",
    contact: {
      email: "",
      mobileNo: "",
      phone: "",
    },
    emergencyContact: {
      name: "",
      mobileNo: "",
      relationship: "",
      address: "",
    },
    paymentInfo: {
      cardNo: "",
      expiresIn: "",
      expiryDateISO: "",
      cardHolder: "",
      issuingBank: "",
      cardType: "",
      billingAddress: "",
    },
    insuranceInfo: {
      provider: "",
      policyNo: "",
      coverage: "",
      expiryDate: "",
    },
    medicalLicense: {
      licenseNumber: "",
      issuedBy: "",
      validUntil: "",
    },
    medicalHistory: "",
    allergies: "",
    currentMedications: "",
    specialization: "",
    department: "",
    occupation: "",
    maritalStatus: "",
    nationality: "",
    notes: "",
    createdAt: "",
    updatedAt: "",
  });

  const handleCancel = () => setIsCancelModalOpen(true);

  const confirmCancel = () => {
    if (user) setEditableUser(user);
    setIsEditing(false);
    setIsCancelModalOpen(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    const [section, key] = name.split(".");

    if (
      ["contact", "emergencyContact", "paymentInfo", "insuranceInfo", "medicalLicense"].includes(
        section
      )
    ) {
      setEditableUser((prev) => ({
        ...prev,
        [section]: {
          ...(prev[section as keyof IUser] as Record<string, any>),
          [key]: value,
        },
      }));

    } else {
      setEditableUser((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSave = async () => {
    if (!userId) return;
    setIsLoading(true);

    try {
      const payload = {
        ...editableUser,
        id: userId,
      };

      const response = await UpdateInternalUserData(payload);
      if (response) {
        if (!_userId) return;
        const id = JSON.parse(_userId);
        const updatedData = await GetInternalUserData({ id });
        if (updatedData) {
          secureStorage.set("account", JSON.stringify(updatedData));
          setUser(updatedData);
          setEditableUser(updatedData);
        }
      }

      setIsEditing(false);
      setIsModalOpen(true);
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setIsLoading(false);
    }
  };


  const fetchAccountDetails = async () => {
    if (!_userId) return;
    const id = JSON.parse(_userId)
    try {
      setIsLoading(true);
      const userData = await GetInternalUserData({ id: id });
      if (userData) setUser(userData);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountDetails();
  }, []);

  useEffect(() => {
    if (user) setEditableUser(user);
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-8">
      {isLoading && <DentalLoadingSpinner show={isLoading} />}
      <div className="max-w-5xl mx-auto space-y-6">
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-4"
        >
          <HomeIcon className="w-5 h-5 mr-2" /> Back to Home
        </button>

        <header className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-blue-700">My Profile</h1>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              View and edit your profile details here.
            </p>
          </div>
          <button
            type="button"
            onClick={isEditing ? handleCancel : () => setIsEditing(true)}
            className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            <Edit2 className="w-4 h-4" /> {isEditing ? "Cancel" : "Edit"}
          </button>
        </header>

        <form className="bg-white shadow-md rounded-xl p-6 grid sm:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              <User className="inline w-5 h-5 mr-1 text-gray-500" /> Name
            </label>
            <input
              type="text"
              name="name"
              value={editableUser.name}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full border rounded px-3 py-2 ${isEditing ? "border-gray-300" : "border-gray-200 bg-gray-100"
                }`}
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Display Name</label>
            <input
              type="text"
              name="displayName"
              value={editableUser.displayName}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full border rounded px-3 py-2 ${isEditing ? "border-gray-300" : "border-gray-200 bg-gray-100"
                }`}
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              <Mail className="inline w-5 h-5 mr-1 text-gray-500" /> Email
            </label>
            <input
              type="email"
              name="contact.email"
              value={editableUser.contact.email}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full border rounded px-3 py-2 ${isEditing ? "border-gray-300" : "border-gray-200 bg-gray-100"
                }`}
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              <Phone className="inline w-5 h-5 mr-1 text-gray-500" /> Phone
            </label>
            <input
              type="tel"
              name="contact.mobileNo"
              value={editableUser.contact.mobileNo}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full border rounded px-3 py-2 ${isEditing ? "border-gray-300" : "border-gray-200 bg-gray-100"
                }`}
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              <HomeIcon className="inline w-5 h-5 mr-1 text-gray-500" /> Address
            </label>
            <input
              type="text"
              name="address"
              value={editableUser.address}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full border rounded px-3 py-2 ${isEditing ? "border-gray-300" : "border-gray-200 bg-gray-100"
                }`}
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              <Calendar className="inline w-5 h-5 mr-1 text-gray-500" /> Date of Birth
            </label>
            <input
              type="date"
              name="dob"
              value={editableUser.dob}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full border rounded px-3 py-2 ${isEditing ? "border-gray-300" : "border-gray-200 bg-gray-100"
                }`}
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Gender</label>
            <select
              name="gender"
              value={editableUser.gender}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full border rounded px-3 py-2 ${isEditing ? "border-gray-300" : "border-gray-200 bg-gray-100"
                }`}
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              <Heart className="inline w-5 h-5 mr-1 text-red-500" /> Blood Type
            </label>
            <input
              type="text"
              name="bloodType"
              value={editableUser.bloodType}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full border rounded px-3 py-2 ${isEditing ? "border-gray-300" : "border-gray-200 bg-gray-100"
                }`}
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              <BriefcaseMedical className="inline w-5 h-5 mr-1 text-blue-500" /> Medical License #
            </label>
            <input
              type="text"
              name="medicalLicense.licenseNumber"
              value={editableUser.medicalLicense.licenseNumber}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full border rounded px-3 py-2 ${isEditing ? "border-gray-300" : "border-gray-200 bg-gray-100"
                }`}
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              <Users className="inline w-5 h-5 mr-1 text-gray-500" /> Emergency Contact
            </label>
            <input
              type="text"
              name="emergencyContact.name"
              placeholder="Name"
              value={editableUser.emergencyContact.name}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full border rounded px-3 py-2 mb-1"
            />
            <input
              type="tel"
              name="emergencyContact.mobileNo"
              placeholder="Phone"
              value={editableUser.emergencyContact.mobileNo}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full border rounded px-3 py-2 mb-1"
            />
            <input
              type="text"
              name="emergencyContact.relationship"
              placeholder="Relationship"
              value={editableUser.emergencyContact.relationship}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">
              <FileText className="inline w-5 h-5 mr-1 text-gray-500" /> Medical History
            </label>
            <textarea
              name="medicalHistory"
              value={editableUser.medicalHistory}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full border rounded px-3 py-2"
              rows={4}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">
              Insurance Policy #
            </label>
            <input
              type="text"
              name="insuranceInfo.policyNo"
              value={editableUser.insuranceInfo.policyNo}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Card Holder</label>
            <input
              type="text"
              name="paymentInfo.cardHolder"
              value={editableUser.paymentInfo.cardHolder}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Card Expiry Date</label>
            <input
              type="date"
              name="paymentInfo.expiryDateISO"
              value={editableUser.paymentInfo.expiryDateISO}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Issuing Bank</label>
            <input
              type="text"
              name="paymentInfo.issuingBank"
              value={editableUser.paymentInfo.issuingBank}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full border rounded px-3 py-2"
            />
          </div>
        </form>

        {isEditing && (
          <div className="flex justify-end gap-4 mt-4">
            <button
              onClick={confirmCancel}
              className="px-6 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        )}

        {isModalOpen && (
          <ModalService
            header="Profile Updated"
            bodyText="Your profile details have been successfully updated."
            buttonText="Close"
            onButtonClick={() => setIsModalOpen(false)}
            readonly={false}
          />
        )}

        {isCancelModalOpen && (
          <ModalService
            header="Cancel Changes"
            bodyText="Are you sure you want to cancel your changes?"
            buttonText="Yes"
            onButtonClick={confirmCancel}
            readonly={false}
            showCancelButton={true}
            cancelButtonText="No"
            onCancelClick={() => setIsCancelModalOpen(false)}
          />
        )}
      </div>
    </div>
  );
}

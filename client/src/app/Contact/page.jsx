"use client";
// components/UserDetailsForm.js
import { useState } from "react";
import axios from "axios";
import { FaUser, FaHome, FaLock, FaChevronRight } from "react-icons/fa";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    profileImage: null,
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    username: "",
    password: "",
    role: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleFileChange = (e) => {
    setFormData({ ...formData, profileImage: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();

      // Append all fields
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      const response = await axios.post(
        "http://localhost:5000/user/userDetails",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          timeout: 5000,
        },
      );

      alert(response.data.message || "User details submitted successfully!");
      console.log("Response data:", response.data);
    } catch (error) {
      let msg = "Failed to submit user details.";

      if (error.response) {
        msg =
          error.response.data?.message ||
          `Server error: ${error.response.status}`;
      } else if (error.request) {
        msg = "No response from server. Please check your connection.";
      } else {
        msg = `Request error: ${error.message}`;
      }

      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  // Reusable styles for a cleaner JSX
  const inputStyle =
    "w-full p-3 text-black bg-gray-50 border border-gray-200 rounded-xl outline-none transition-all duration-200 focus:bg-white focus:ring-2 focus:ring-blue-400 focus:border-transparent";
  const sectionWrapper =
    "p-6 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-4";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      {/* Container with reduced width (max-w-2xl) for better focus */}
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-blue-600 p-8 text-center text-white">
          <h2 className="text-3xl font-bold">User Details Form</h2>
          <p className="opacity-80 mt-2">
            Please fill out the information below
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Personal Info */}
          <div className={sectionWrapper}>
            <div className="flex items-center text-blue-600 font-bold mb-2">
              <FaUser className="mr-2" />
              <span>Personal Info</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Profile Image Upload */}
              <div className="md:col-span-2">
                <label className="block mb-1 font-medium text-gray-600">
                  Profile Image
                </label>
                <input
                  type="file"
                  name="profileImage"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full border border-gray-300 rounded-xl p-3 bg-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
                />
              </div>

              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className={`${inputStyle} placeholder-gray-400`}
                required
              />

              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className={`${inputStyle} placeholder-gray-400`}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className={`${inputStyle} md:col-span-2 placeholder-gray-400`}
                required
              />
            </div>
          </div>

          {/* Address Info */}
          <div className={sectionWrapper}>
            <div className="flex items-center text-green-600 font-bold mb-2">
              <FaHome className="mr-2" />
              <span>Address Info</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                className={`${inputStyle} md:col-span-2 placeholder-gray-400`}
                required
              />

              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                className={`${inputStyle} placeholder-gray-400`}
                required
              />

              <input
                type="text"
                name="zip"
                placeholder="ZIP Code"
                value={formData.zip}
                onChange={handleChange}
                className={`${inputStyle} placeholder-gray-400`}
                required
              />
            </div>
          </div>

          {/* Account Info */}
          <div className={sectionWrapper}>
            <div className="flex items-center text-red-600 font-bold mb-2">
              <FaLock className="mr-2" />
              <span>Account Info</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                className={`${inputStyle} placeholder-gray-400`}
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={`${inputStyle} placeholder-gray-400`}
                required
              />

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`${inputStyle} md:col-span-2 bg-white`}
                required
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="editor">Editor</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full group flex items-center justify-center bg-[#3a7d44] hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-lg shadow-blue-200 active:scale-[0.98] disabled:opacity-70"
            >
              {loading ? "Processing..." : "Submit Registration"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

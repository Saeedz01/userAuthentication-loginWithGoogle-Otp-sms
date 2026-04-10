"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => (document.body.style.overflow = "auto");
  }, [isModalOpen]);

  // Fetch users
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axios.get("http://localhost:5000/user/userDetails");
        setUsers(res.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    }
    fetchUsers();
  }, []);

  // Delete user
  const handleDelete = async (userId) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.delete(`http://localhost:5000/user/deluserDetails/${userId}`);
      setUsers(users.filter((u) => u._id !== userId));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  // Open modal
  const handleUpdate = (user) => {
    setSelectedUser(user);
    setFormData(user);
    setIsModalOpen(true);
  };

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  //  const handleFileChange = (e) => {
  //   setFormData({ ...formData, profileImage: e.target.files[0] });
  // };
  // Confirm update
  const handleConfirmUpdate = async () => {
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null && key !== 'profileImage' || (key === 'profileImage' && formData[key] instanceof File)) {
        data.append(key, formData[key]);
      }
    });
    try {
      const res = await axios.put(
        `http://localhost:5000/user/updateUserDetails/${selectedUser._id}`,
        data,
      );

      // Update UI with server response
      setUsers(
        users.map((u) =>
          u._id === selectedUser._id ? res.data.updatedUser : u,
        ),
      );

      alert(res.data.message || "User updated successfully");
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Failed to update user");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">
        User Management Dashboard
      </h1>

      {/* User Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <div
            key={user._id}
            className="bg-white shadow-lg rounded-lg p-6 border hover:shadow-xl transition"
          >
            {/* Profile Image */}
            <div className="w-full h-48 mb-4">
              {user.profileImage ? (
                <img
                  src={user.profileImage} // backend se Base64 ya URL
                  alt={`${user.firstName} ${user.lastName}`}
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded">
                  <span className="text-gray-500">No Image</span>
                </div>
              )}
            </div>

            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              {user.firstName} {user.lastName}
            </h2>

            <p className="text-sm text-gray-600">
              <b>Email:</b> {user.email}
            </p>
            <p className="text-sm text-gray-600">
              <b>Address:</b> {user.address}, {user.city} {user.zip}
            </p>
            <p className="text-sm text-gray-600">
              <b>Username:</b> {user.username}
            </p>
            <p className="text-sm text-gray-600 mb-3">
              <b>Role:</b> {user.role}
            </p>

            <div className="flex justify-evenly gap-2 mt-4">
              <button
                onClick={() => alert(JSON.stringify(user, null, 2))}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                View
              </button>

              <button
                onClick={() => handleUpdate(user)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Update
              </button>

              <button
                onClick={() => handleDelete(user._id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Box */}
          <div className="relative bg-white w-full max-w-md rounded-lg border border-gray-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex justify-between items-center p-5 border-b bg-white">
              <h2 className="text-xl font-bold text-gray-800">Update User</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <span className="text-2xl">&times;</span>
              </button>
            </div>

            {/* Form */}
            <div className="flex-1 overflow-y-auto p-6 bg-white custom-scrollbar">
              <div className="flex flex-col gap-5">
                {/* Profile Image Upload */}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">
                    Profile Image
                  </label>
                  <input
                    type="file"
                    name="profileImage"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file)
                        setFormData({ ...formData, profileImage: file });
                    }}
                    className="w-full border border-gray-300 rounded-md p-2 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
                  />
                </div>

                {/* Other fields dynamically */}
                {Object.keys(formData).map((key) => {
                  if (
                    key === "password" ||
                    key === "_id" ||
                    key === "profileImage"
                  )
                    return null;

                  return (
                    <div key={key} className="space-y-1">
                      <label className="text-sm font-medium text-gray-700 capitalize">
                        {key.replace(/([A-Z])/g, " $1")}
                      </label>
                      <input
                        type="text"
                        name={key}
                        value={formData[key] || ""}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 p-5 border-t bg-gray-50">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 shadow-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmUpdate}
                className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 shadow-sm transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

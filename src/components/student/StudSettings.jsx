import React, { useEffect, useState } from "react";
import { FaUser, FaCamera } from "react-icons/fa";
import { useStudent } from "../../CONTEXT/StudentContext";

const StudSettings = () => {
  const { students, updateStudent } = useStudent();

  const [student, setStudent] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Get logged student
  useEffect(() => {
    const studentId = localStorage.getItem("studentAuth");

    if (studentId && students.length > 0) {
      const loggedStudent = students.find(
        (s) => String(s.id) === String(studentId)
      );
      setStudent(loggedStudent);
    }
  }, [students]);

  // Handle input
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  // Save
  const handleSave = () => {
    updateStudent(student);
    setIsEditing(false);
    alert("Profile updated successfully");
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  if (!student) return <p className="p-10">Loading profile...</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md md:max-w-6xl p-6 md:p-10">

        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          Student Settings
        </h2>

        <div className="bg-gray-50 rounded-xl p-6 md:p-8 shadow-inner">
          <div className="flex flex-col md:flex-row gap-10">

            {/* LEFT */}
            <div className="flex flex-col items-center md:w-1/3">
              <FaUser className="text-blue-600 text-4xl mb-4" />

              <img
                src={student.img}
                alt="profile"
                className="w-28 h-28 rounded-full object-cover"
              />

              {isEditing && (
                <label className="mt-3 cursor-pointer text-sm text-blue-600">
                  Change Photo
                  <input
                    type="file"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files[0];
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setStudent({
                          ...student,
                          img: reader.result,
                        });
                      };
                      if (file) reader.readAsDataURL(file);
                    }}
                  />
                </label>
              )}
            </div>

            {/* RIGHT */}
            <div className="md:w-2/3 space-y-5">

              <Input
                label="Full Name"
                name="name"
                value={student.name}
                isEditing={isEditing}
                onChange={handleChange}
              />

              <Input
                label="Email"
                name="email"
                value={student.email}
                isEditing={isEditing}
                onChange={handleChange}
              />

              <Input
                label="Phone"
                name="phone"
                value={student.phone}
                isEditing={isEditing}
                onChange={handleChange}
              />

              <Input
                label="Class"
                name="class"
                value={student.class}
                isEditing={isEditing}
                onChange={handleChange}
              />

              {/* User ID (readonly) */}
              <div>
                <label className="text-sm font-medium block">User ID</label>
                <input
                  value={student.userId}
                  readOnly
                  className="w-full mt-2 p-3 bg-gray-200 rounded-md"
                />
              </div>

              {/* Buttons */}
              <div className="pt-4 flex gap-3">
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-blue-600 text-white px-6 py-2 rounded-md"
                  >
                    Edit
                  </button>
                ) : (
                  <>
                    <button
                      onClick={handleSave}
                      className="bg-green-600 text-white px-6 py-2 rounded-md"
                    >
                      Save
                    </button>

                    <button
                      onClick={handleCancel}
                      className="bg-gray-400 text-white px-6 py-2 rounded-md"
                    >
                      Cancel
                    </button>
                  </>
                )}
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable Input
const Input = ({ label, name, value, isEditing, onChange }) => (
  <div>
    <label className="text-sm font-medium block">{label}</label>
    <input
      name={name}
      value={value || ""}
      onChange={onChange}
      readOnly={!isEditing}
      className={`w-full mt-2 p-3 rounded-md ${
        isEditing ? "bg-white border" : "bg-gray-200"
      }`}
    />
  </div>
);

export default StudSettings;
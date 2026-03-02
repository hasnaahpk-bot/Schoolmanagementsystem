import React, { useEffect, useState } from "react";
import { FaUser, FaCamera } from "react-icons/fa";

const TSettings = () => {
  const [teacher, setTeacher] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // Load logged-in teacher
  useEffect(() => {
    const teacherId = localStorage.getItem("teacherAuth");
    const stored = JSON.parse(localStorage.getItem("teachers_data"));

    if (teacherId && stored?.data) {
      const loggedTeacher = stored.data.find(
        (t) => String(t.id) === String(teacherId)
      );
      setTeacher(loggedTeacher);
    }
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setTeacher({
      ...teacher,
      [e.target.name]: e.target.value,
    });
  };

  // Save updated teacher
  const handleSave = () => {
    const stored = JSON.parse(localStorage.getItem("teachers_data"));

    const updatedData = stored.data.map((t) =>
      String(t.id) === String(teacher.id) ? teacher : t
    );

    localStorage.setItem(
      "teachers_data",
      JSON.stringify({ data: updatedData })
    );

    setEditMode(false);
    alert("Profile updated successfully");
  };

  if (!teacher) return <p className="p-10">Loading profile...</p>;

  return (
    <div className="bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md md:max-w-6xl p-6 md:p-10">

        <h2 className="text-xl md:text-2xl font-semibold mb-2">
          Teacher Settings
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Manage your profile information
        </p>

        <div className="bg-gray-50 rounded-xl p-6 md:p-8 shadow-inner">
          <div className="flex flex-col md:flex-row gap-10">

            {/* LEFT */}
            <div className="flex flex-col items-center md:w-1/3">
              <div className="relative">
                <img
                  src={
                    teacher.img ||
                    "https://randomuser.me/api/portraits/men/32.jpg"
                  }
                  alt="profile"
                  className="w-28 h-28 rounded-full object-cover"
                />
                {editMode && (
                  <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer">
                    <FaCamera size={12} />
                    <input
                      type="file"
                      hidden
                      onChange={(e) => {
                        const file = e.target.files[0];
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setTeacher({
                            ...teacher,
                            photo: reader.result,
                          });
                        };
                        if (file) reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                )}
              </div>
            </div>

            {/* RIGHT */}
            <div className="md:w-2/3 space-y-4">

              <Input
                label="Full Name"
                name="name"
                value={teacher.name}
                editMode={editMode}
                onChange={handleChange}
              />

              <Input
                label="Email"
                name="email"
                value={teacher.email}
                editMode={editMode}
                onChange={handleChange}
              />

              <Input
                label="Phone"
                name="phone"
                value={teacher.phone}
                editMode={editMode}
                onChange={handleChange}
              />

              <Input
                label="Class"
                name="class"
                value={teacher.subject}
                editMode={editMode}
                onChange={handleChange}
              />

              <Input
                label="User ID"
                name="userId"
                value={teacher.userId}
                editMode={false}
              />

              {/* Buttons */}
              <div className="pt-4 flex gap-3">
                {!editMode ? (
                  <button
                    onClick={() => setEditMode(true)}
                    className="bg-blue-600 text-white px-6 py-2 rounded-md"
                  >
                    Edit
                  </button>
                ) : (
                  <button
                    onClick={handleSave}
                    className="bg-green-600 text-white px-6 py-2 rounded-md"
                  >
                    Save
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable Input Component
const Input = ({ label, name, value, editMode, onChange }) => (
  <div>
    <label className="text-sm font-medium block">{label}</label>
    <input
      name={name}
      value={value || ""}
      onChange={onChange}
      readOnly={!editMode}
      className={`w-full mt-2 p-3 rounded-md ${
        editMode ? "bg-white border" : "bg-gray-200 cursor-not-allowed"
      }`}
    />
  </div>
);

export default TSettings;
import React, { useEffect, useState } from "react";
import Doc from "../../assets/doc.svg";
import { useSchool } from "../../CONTEXT/SchoolContext";
import { initialState, ACTION_BUTTONS } from "../../CONSTANTS/school";

const SUBJECT_OPTIONS = [
  "English", "Malayalam", "Hindi", "Arabic", "Maths",
  "Physics", "Chemistry", "Biology", "Social Science", "IT",
];

const LOGIN_FIELDS = [
  { name: "userId", placeholder: "User ID" },   // ✅ correct key
  { name: "password", placeholder: "Password" },
];

const CONTACT_FIELDS = [
  { name: "phone", label: "Phone", placeholder: "Contact Number", half: true },
  { name: "email", label: "Email", placeholder: "example@gmail.com", half: true },
  { name: "address", label: "Address", placeholder: "Area and Street", half: false },
  { name: "pincode", label: "Pincode", placeholder: "Pincode", half: true },
  { name: "district", label: "District", placeholder: "District", half: true },
  { name: "location", label: "Location", placeholder: "Location", half: false },
];

const TeachersForm = () => {
  const { addTeacher, updateTeacher, editingTeacher, setEditingTeacher, setIsOpen, closeForm } = useSchool();

  const [formData, setFormData] = useState({
    ...initialState,
    isHOD: false,           // ✅ add this
    usernameManual: false,
    passwordManual: false,
  });

  useEffect(() => {
    if (editingTeacher) {
      const [firstName = "", lastName = ""] = editingTeacher.name.split(" ");
      setFormData({
        ...editingTeacher,
        firstName,
        lastName,
        usernameManual: true,
        passwordManual: true,
      });
    }
  }, [editingTeacher]);

  // Credential Generator (unchanged)
  const generateCredentials = (data) => {
    const updated = { ...data };

    if (!updated.usernameManual && updated.firstName && updated.subject && updated.dob) {
      const date = new Date(updated.dob);
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const subjectPart = updated.subject.slice(0, 3);
      updated.userId = `${updated.firstName}_${subjectPart}_${month}${day}`.toUpperCase();
    }

    if (!updated.passwordManual && updated.firstName && updated.phone) {
      const last4 = updated.phone.toString().slice(-4);
      updated.password = `${updated.firstName}@${last4}`;
    }

    return updated;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: value,
        ...(name === "username" && { usernameManual: true }),
        ...(name === "password" && { passwordManual: true }),
      };
      return generateCredentials(updated);
    });
  };

  const handleReset = () =>
    setFormData({
      ...initialState,
      usernameManual: false,
      passwordManual: false,
    });

  const handleClose = () => {
    setEditingTeacher(null);
    closeForm?.();
    setIsOpen?.(false);
  };

  const handleSave = () => {
    if (!formData.firstName || !formData.subject) {
      alert("Please fill required fields");
      return;
    }

    const teacherData = {
      ...formData,
      id: editingTeacher?.id ?? Date.now(),
      name: `${formData.firstName} ${formData.lastName}`,
      isHOD: formData.isHOD || false,   // ✅ important
    };

    editingTeacher ? updateTeacher(teacherData) : addTeacher(teacherData);
    handleClose();
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 300 * 1024) {
      alert("Image should be less than 300KB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () =>
      setFormData((prev) => ({ ...prev, img: reader.result }));
    reader.readAsDataURL(file);
  };


  const ActionButtons = ({ mobile = false }) => (
    <div className={mobile ? "flex md:hidden py-10 gap-3" : "hidden md:flex gap-3"}>
      {ACTION_BUTTONS.map(({ label, style, action }) => (
        <button
          key={label}
          type="button"
          onClick={action === "close" ? handleClose : action === "reset" ? handleReset : handleSave}
          className={`${style} rounded-2xl w-20 h-7 active:scale-95 shadow-md`}
        >
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col items-center w-full pt-5 pb-20 px-5 gap-5 bg-gray-100 overflow-y-auto h-screen">

      {/* Header */}
      <div className="flex flex-col md:flex-row items-center md:justify-between w-full">
        <div className="flex flex-row items-center justify-between gap-5 md:gap-10">
          <button className="bg-white text-2xl shadow-md px-2 rounded active:scale-98" onClick={handleClose}>←</button>
          <h1 className="text-[24px] font-medium">{editingTeacher ? "Edit Teacher" : "Add New Teacher"}</h1>
        </div>
        <ActionButtons />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Basic Information */}
        <div className="bg-white rounded-2xl h-fit shadow-sm">
          <div className="border-b px-6 py-4">
            <h2 className="text-lg font-semibold">Basic Information</h2>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Left Section */}
            <div className="md:col-span-2 space-y-5">

              {/* Names */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName || ""}
                  onChange={handleChange}
                  placeholder="First Name"
                  className="border rounded-lg px-3 py-2 shadow-sm"
                />
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName || ""}
                  onChange={handleChange}
                  placeholder="Last Name"
                  className="border rounded-lg px-3 py-2 shadow-sm"
                />
              </div>

              {/* Gender */}
              <p className="text-sm mb-2">Gender</p>
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex gap-6">
                  {["Male", "Female"].map((g) => (
                    <label key={g} className="flex items-center gap-2 text-sm">
                      <input
                        type="radio"
                        name="gender"
                        value={g}
                        checked={formData.gender === g}
                        onChange={handleChange}
                      />
                      {g}
                    </label>
                  ))}
                </div>

                <input
                  type="date"
                  name="dob"
                  value={formData.dob || ""}
                  onChange={handleChange}
                  className="border rounded-lg px-3 py-2 w-full md:w-auto"
                />
              </div>
              {/* DOB */}


              {/* Subject */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select
                  name="subject"
                  value={formData.subject || ""}
                  onChange={handleChange}
                  className="border rounded-lg px-3 py-2 shadow-sm"
                >
                  <option value="">Select Subject</option>
                  {SUBJECT_OPTIONS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              {/* HOD Assignment */}
              <div className="flex items-center gap-3 mt-2">
                <input
                  type="checkbox"
                  name="isHOD"
                  checked={formData.isHOD || false}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      isHOD: e.target.checked,
                    }))
                  }
                />
                <label className="text-sm font-medium">
                  Assign as HOD
                </label>
              </div>
            </div>

            {/* Image */}
            <div className="flex justify-center">
              <div className="w-full border-2 border-dashed rounded-xl h-[200px] flex items-center justify-center">
                <input
                  type="file"
                  id="imgUpload"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <div
                  onClick={() => document.getElementById("imgUpload").click()}
                  className="cursor-pointer text-center"
                >
                  {formData.img ? (
                    <img src={formData.img} className="w-24 h-24 object-cover rounded-lg" />
                  ) : (
                    <>
                      <img src={Doc} className="w-10 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Upload Image</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">

          {/* Contact */}
          <div className="bg-white rounded-2xl shadow-sm">
            <div className="border-b px-6 py-4">
              <h2 className="text-lg font-semibold">Contact Information</h2>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CONTACT_FIELDS.map(({ name, label, placeholder, half }) => (
                <div key={name} className={`${!half ? "sm:col-span-2" : ""}`}>
                  <label className="text-sm">{label}</label>
                  <input
                    name={name}
                    placeholder={placeholder}
                    value={formData[name] || ""}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2 w-full"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Login */}
          <div className="bg-white rounded-2xl shadow-sm">
            <div className="border-b px-6 py-4">
              <h2 className="text-lg font-semibold">Login Details</h2>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {LOGIN_FIELDS.map(({ name, placeholder }) => (
                <input
                  key={name}
                  name={name}
                  placeholder={placeholder}
                  value={formData[name] || ""}
                  onChange={handleChange}
                  className="border rounded-lg px-3 py-2"
                />
              ))}
            </div>
          </div>

        </div>
      </div>
      <ActionButtons mobile />
    </div>
  );
};

export default TeachersForm;
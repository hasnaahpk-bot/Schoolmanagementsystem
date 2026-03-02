import React, { useEffect, useState } from "react";
import Doc from "../../assets/doc.svg";
import { LOGIN_FIELDS, CONTACT_FIELDS, PARENT_FIELDS, ACTION_BUTTONS } from "../../CONSTANTS/school";
import { studentInitialState } from "../../CONSTANTS/school";
import { useStudent } from "../../CONTEXT/StudentContext";

const StudentForm = ({ closeForm }) => {
  const { addStudent, updateStudent, editingStudent, setEditingStudent } = useStudent();
  const [formData, setFormData] = useState(studentInitialState);

  useEffect(() => {
    if (editingStudent) {
      const [firstName = "", lastName = ""] = editingStudent.name.split(" ");
      setFormData({ ...editingStudent, firstName, lastName });
    }
  }, [editingStudent]);

  // ───────── AUTO USERID & PASSWORD ─────────
  // ───────── GENERATE CREDENTIALS FUNCTION ─────────
const generateCredentials = (data) => {
  const updated = { ...data };

  // Generate UserID if not manually edited
  if (!updated.userIdManual && updated.firstName && updated.class && updated.division && updated.dob) {
    const date = new Date(updated.dob);
    const day = String(date.getDate()).padStart(2, "0");     // Day first
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Then month

    updated.userId = `${updated.firstName.toLowerCase()}${updated.class}${updated.division.toUpperCase()}${day}${month}`;
  }

  // Generate Password if not manually edited
  if (!updated.isPasswordEdited && updated.firstName && updated.phone && updated.phone.length >= 4) {
    const last4 = updated.phone.slice(-4);
    updated.password = `${updated.firstName.toLowerCase()}@${last4}`;
  }

  return updated;
};

// ───────── USE EFFECT TO AUTO-GENERATE ─────────
useEffect(() => {
  setFormData(prev => generateCredentials(prev));
}, [formData.firstName, formData.class, formData.division, formData.dob, formData.phone]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "password") setFormData(prev => ({ ...prev, isPasswordEdited: true }));
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleReset = () => setFormData(studentInitialState);

  const handleClose = () => {
    setEditingStudent?.(null);
    closeForm?.();
  };

  const handleSave = () => {
    if (!formData.firstName || !formData.class) {
      alert("Please fill required fields (First Name and Class)");
      return;
    }
    const studentData = {
      ...formData,
      id: editingStudent?.id ?? Date.now(),
      name: `${formData.firstName} ${formData.lastName}`,
    };
    editingStudent ? updateStudent(studentData) : addStudent(studentData);
    handleClose();
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 300 * 1024) { alert("Image should be less than 300KB"); return; }
    const reader = new FileReader();
    reader.onloadend = () => setFormData(prev => ({ ...prev, img: reader.result }));
    reader.readAsDataURL(file);
  };

  const renderInput = ({ name, label, type = "text", placeholder }, extraClass = "") => (
    <div key={name} className="flex flex-col gap-2">
      {label && <h1>{label}</h1>}
      <input
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className={`w-full border border-[#D4D4D4] rounded-md text-gray-500 px-2 py-1 shadow-md appearance-none focus:outline-none active:scale-98 ${extraClass}`}
      />
    </div>
  );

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
    <div className="flex flex-col items-center w-full pt-5 pb-20 px-5 bg-gray-100 overflow-y-auto h-screen">

      {/* Header */}
      <div className="flex flex-col md:flex-row items-center md:justify-between w-full">
        <div className="flex flex-row items-center justify-between gap-5 md:gap-10">
          <button className="bg-white text-2xl shadow-md px-2 rounded active:scale-98" onClick={handleClose}>←</button>
          <h1 className="text-[24px] font-medium">{editingStudent ? "Edit Student" : "Add New Student"}</h1>
        </div>
        <ActionButtons />
      </div>

      <div className="flex flex-col md:grid grid-cols-2 gap-3 bg-gray-100 w-full pt-10">

        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-3">

          {/* Basic Information */}
          <div className="flex flex-col gap-3 bg-white rounded-2xl py-3">
            <h1 className="border-b border-gray-300 font-semibold text-[18px] px-5 py-2">Basic Information</h1>
            <div className="flex flex-col md:grid grid-cols-2 px-5 py-2 gap-2">

              {/* Left sub-column */}
              <div className="flex flex-col gap-2">

                {/* First Name */}
                <div className="flex flex-col gap-2">
                  <h1>First Name</h1>
                  <input
                    type="text" name="firstName" value={formData.firstName}
                    onChange={handleChange} placeholder="First Name"
                    className="w-full border border-[#D4D4D4] rounded-md text-gray-500 px-2 py-1 shadow-md active:scale-98"
                  />
                  {/* Last Name — mobile only */}
                  <div className="flex flex-col md:hidden gap-2 mt-1">
                    <h1>Last Name</h1>
                    <input
                      type="text" name="lastName" value={formData.lastName}
                      onChange={handleChange} placeholder="Last Name"
                      className="w-full border border-[#D4D4D4] rounded-md text-gray-500 px-2 py-1 shadow-md active:scale-98"
                    />
                  </div>
                </div>

                {/* Gender */}
                <div className="flex flex-col gap-2">
                  <h1>Gender</h1>
                  <div className="flex flex-row">
                    {["male", "female"].map((g) => (
                      <label key={g} className="flex items-center gap-2 px-4 py-2 cursor-pointer">
                        <input type="radio" name="gender" value={g}
                          checked={formData.gender === g} onChange={handleChange} />
                        {g.charAt(0).toUpperCase() + g.slice(1)}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Date of Birth */}
                <div className="flex flex-col gap-2">
                  <h1>Date of Birth</h1>
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange}
                    className="w-full border border-[#D4D4D4] rounded-md shadow-md text-gray-500 px-2 py-1 active:scale-98" />
                </div>

                {/* Class & Division */}
                <div className="flex gap-3">
                  {[
                    {
                      name: "class",
                      placeholder: "Class",
                      options: [1,2,3,4,5,6,7,8,9,10].map((c) => ({ value: String(c), label: ` ${c}` })),
                    },
                    {
                      name: "division",
                      placeholder: "Division",
                      options: ["A","B","C","D","E"].map((d) => ({ value: d, label: d })),
                    },
                  ].map(({ name, placeholder, options }) => (
                    <select key={name} name={name} value={formData[name]} onChange={handleChange}
                      className="w-full border border-[#D4D4D4] rounded-md text-gray-700 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md">
                      <option value="">{placeholder}</option>
                      {options.map(({ value, label }) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  ))}
                </div>
              </div>

              {/* Right sub-column */}
              <div className="flex flex-col gap-2">
                {/* Last Name — desktop only */}
                <div className="hidden md:flex flex-col gap-2">
                  <h1>Last Name</h1>
                  <input type="text" name="lastName" value={formData.lastName}
                    onChange={handleChange} placeholder="Last Name"
                    className="w-full border border-[#D4D4D4] rounded-md text-gray-500 px-2 py-1 shadow-md active:scale-98" />
                </div>

                {/* Image Upload */}
                <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-400 mt-4 rounded-xl gap-3">
                  <input type="file" id="studentFileUpload" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  <div onClick={() => document.getElementById("studentFileUpload").click()}
                    className="cursor-pointer flex flex-col items-center gap-2">
                    {formData.img
                      ? <img src={formData.img} alt="Preview" className="w-28 h-28 object-cover rounded-full border shadow-md" />
                      : <><img src={Doc} className="w-12 opacity-70" alt="upload" /><p className="text-sm text-gray-500">Click to upload image</p></>
                    }
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => document.getElementById("studentFileUpload").click()}
                      className="border border-gray-400 text-sm px-3 py-1 rounded-xl hover:bg-gray-100 active:scale-95">
                      {formData.img ? "Change Image" : "Select Files"}
                    </button>
                    {formData.img && (
                      <button type="button" onClick={() => setFormData((prev) => ({ ...prev, img: "" }))}
                        className="border border-red-300 text-red-500 text-sm px-3 py-1 rounded-xl hover:bg-red-50 active:scale-95">
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Parent Details */}
          <div className="flex flex-col gap-3 bg-white rounded-2xl py-3">
            <h1 className="border-b border-gray-300 font-semibold text-[18px] px-5 py-2">Parent Details</h1>
            <div className="flex flex-col md:grid grid-cols-2 px-5 py-2 gap-2">
              <div className="flex flex-col gap-2">
                {PARENT_FIELDS.filter(f => f.col === "left").map(f => renderInput(f))}
              </div>
              <div className="flex flex-col gap-2">
                {PARENT_FIELDS.filter(f => f.col === "right").map(f => renderInput(f))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="bg-gray-100 flex flex-col gap-3">

          {/* Login/Account Details */}
          <div className="flex flex-col gap-2 bg-white rounded-2xl py-3">
            <h1 className="border-b border-[#D4D4D4] font-bold text-[18px] px-5 pb-2">Login/Account Details</h1>
            <div className="flex flex-col md:flex-row gap-2 justify-center p-5">
              {LOGIN_FIELDS.map(({ name, placeholder, type }) => (
                <input key={name} type={type} name={name} placeholder={placeholder}
                  value={formData[name]} onChange={handleChange}
                  className="border border-[#D4D4D4] rounded-md w-full py-2 md:m-3 pl-5 shadow-md active:scale-98" />
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col gap-2 bg-white rounded-2xl py-3">
            <h1 className="border-b border-[#D4D4D4] font-bold text-[18px] px-5 pb-2">Contact Information</h1>
             <div className="flex flex-col md:flex-row justify-center gap-2">
              {CONTACT_FIELDS.filter((f) => f.layout === "half").map(({ name, label, placeholder }) => (
                <div key={name} className="flex flex-col w-full">
                  <h1 className="px-4">{label}</h1>
                  <input type="text" name={name} placeholder={placeholder}
                    value={formData[name]} onChange={handleChange}
                    className="border border-[#D4D4D4] rounded-md py-2 m-3 pl-5 shadow-md active:scale-98" />
                </div>
              ))}
            </div>

            {/* Address (full width) */}
            {CONTACT_FIELDS.filter((f) => f.layout === "full" && f.name === "address").map(({ name, label, placeholder }) => (
              <div key={name} className="flex flex-col px-3">
                <h1 className="px-1">{label}</h1>
                <input type="text" name={name} placeholder={placeholder}
                  value={formData[name]} onChange={handleChange}
                  className="border border-[#D4D4D4] rounded-md w-full py-2 mt-1 pl-5 shadow-md active:scale-98" />
              </div>
            ))}

            {/* Pincode + District (grouped half width) */}
            <div className="flex gap-2 px-3">
              {CONTACT_FIELDS.filter((f) => f.layout === "group").map(({ name, placeholder }) => (
                <input key={name} type="text" name={name} placeholder={placeholder}
                  value={formData[name]} onChange={handleChange}
                  className="border border-[#D4D4D4] rounded-md w-full py-2 pl-5 shadow-md active:scale-98" />
              ))}
            </div>

            {/* Location (full width, no label) */}
            <div className="px-3">
              <input type="text" name="location" placeholder="Location"
                value={formData.location} onChange={handleChange}
                className="border border-[#D4D4D4] rounded-md w-full py-2 pl-5 shadow-md active:scale-98" />
            </div>
          </div>
        </div>
      </div>

      <ActionButtons mobile />
    </div>
  );
};

export default StudentForm;
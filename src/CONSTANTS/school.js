export  const initialState = {
        firstName: "",
        lastName: "",
        gender: "",
        dob: "",
        img: "",
        subject: "",
        username: "",
        password: "",
        phone: "",
        email: "",
        address: "",
        pincode: "",
        district: "",
        location: "",
    };

    export const studentInitialState = {
    firstName: "",
    lastName: "",
    gender: "",
    dob: "",
    img: "",
    class: "",
    division: "",
    username: "",
    password: "",
    phone: "",
    email: "",
    address: "",
    pincode: "",
    district: "",
    location: "",
    fatherName: "",
    fatherContact: "",
    fatherOccupation: "",
    motherName: "",
    motherContact: "",
    annualIncome: "",
};


export const LOGIN_FIELDS = [
  { name: "userId", placeholder: "User ID", type: "text" },       // <- Add this
  { name: "password", placeholder: "Password", type: "text" }
];

export const CONTACT_FIELDS = [
  { name: "phone",    label: "Phone",   placeholder: "Contact Number",    layout: "half" },
  { name: "email",    label: "Email",   placeholder: "example@gmail.com", layout: "half" },
  { name: "address",  label: "Address", placeholder: "Area and Street",   layout: "full" },
  { name: "pincode",  label: "",        placeholder: "PinCode",           layout: "group" },
  { name: "district", label: "",        placeholder: "District",          layout: "group" },
  { name: "location", label: "",        placeholder: "Location",          layout: "full", noLabel: true },
];

export const PARENT_FIELDS = [
  // left column
  { name: "fatherName",       label: "Father Name",       type: "text",   placeholder: "Name",       col: "left" },
  { name: "fatherContact",    label: "Father Contact",    type: "number", placeholder: "Contact",    col: "left" },
  { name: "fatherOccupation", label: "Father Occupation", type: "text",   placeholder: "Ex: Business", col: "left" },
  // right column
  { name: "motherName",    label: "Mother Name",    type: "text",   placeholder: "Name",      col: "right" },
  { name: "motherContact", label: "Mother Contact", type: "number", placeholder: "Contact",   col: "right" },
  { name: "annualIncome",  label: "Annual Income",  type: "number", placeholder: "1,00,000",  col: "right" },
];

export const ACTION_BUTTONS = [
  { label: "cancel", style: "bg-white hover:bg-blue-600 hover:text-white", action: "close" },
  { label: "reset",  style: "bg-white hover:bg-blue-600 hover:text-white", action: "reset" },
  { label: "save",   style: "bg-blue-600 text-white hover:bg-blue-400",    action: "save"  },
];


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";

const Login = () => {
  const navigate = useNavigate();

  // Login states
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("Admin");

  // OTP states
  const [showOtp, setShowOtp] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [otpExpiry, setOtpExpiry] = useState(null);
  const [timer, setTimer] = useState(0);

  const roles = ["Admin", "Teacher", "Student"];
  const selectedIndex = roles.indexOf(selectedRole);

  

  // Common OTP sender (used for login + resend)
  const sendOtp = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    setGeneratedOtp(otp);
    setShowOtp(true);

    const expiryTime = Date.now() + 60000;
    setOtpExpiry(expiryTime);
    setTimer(60);

    // Countdown
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

 emailjs
  .send(
    "service_7d7hk1e",
    "template_7q9njwv",
    {
      to_email: userId,   // FIXED
      otp: otp,
    },
    "tnOUgEzbpsodOn-3k"
  )
  .then(() => {
    alert("OTP sent to your email");
  })
  .catch((err) => {
    console.error("EmailJS error:", err);
    alert("Failed to send OTP");
  });
  };

  // Login submit
 const handleSubmit = (e) => {
  e.preventDefault();

  // ---------- ADMIN LOGIN ----------
  if (selectedRole === "Admin") {
    if (userId === "admin@edu.com" && password === "123456") {
      sendOtp();
    } else {
      alert("Invalid Admin credentials");
    }
    return;
  }

  // ---------- TEACHER LOGIN ----------
  if (selectedRole === "Teacher") {
    const stored = JSON.parse(localStorage.getItem("teachers_data"));

    if (!stored || !stored.data) {
      alert("No teachers available");
      return;
    }

    const teacher = stored.data.find(
      (t) => t.userId === userId && t.password === password
    );

    if (teacher) {
      localStorage.setItem("teacherAuth", teacher.id);
      navigate("/teachers"); // change if you have teacher dashboard
    } else {
      alert("No teacher found with this User ID or Password");
    }

    return;
  }

  // ---------- STUDENT LOGIN ----------
  if (selectedRole === "Student") {
    const stored = JSON.parse(localStorage.getItem("students_data"));

    if (!stored || !stored.data) {
      alert("No students available");
      return;
    }

    const student = stored.data.find(
      (s) => s.userId === userId && s.password === password
    );

    if (student) {
      localStorage.setItem("studentAuth", student.id);
      navigate("/students"); // change if you have student dashboard
    } else {
      alert("No student found with this User ID or Password");
    }
  }
};

  // Verify OTP
  const handleVerifyOtp = () => {
    if (Date.now() > otpExpiry) {
      alert("OTP expired");
      setShowOtp(false);
      return;
    }

    if (enteredOtp === generatedOtp) {
      localStorage.setItem("adminAuth", "true");
      navigate("/admin");
    } else {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex md:items-center md:justify-center px-0 md:px-4">
      <div className="w-full md:max-w-4xl bg-white md:rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2">
        {/* Left Branding (Desktop only) */}
        <div className="hidden  md:flex flex-col justify-center items-center bg-blue-50 p-10">
          <div className="h-16 w-16 rounded-xl bg-blue-600 text-white flex items-center justify-center text-3xl mb-4">
            🎓
          </div>
          <h1 className="text-2xl font-semibold">EduManage</h1>
          <p className="text-sm text-gray-500 mt-2 text-center">
            School Management System
          </p>

          {/* Role Switch */}
          <div className="relative mt-6 w-72 p-1 bg-gray-200 rounded-2xl shadow-inner">
            <div
              className="absolute top-1 h-[calc(100%-8px)] w-1/3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl transition-all"
              style={{ transform: `translateX(${selectedIndex * 96}%)` }}
            />
            <div className="relative grid grid-cols-3 text-sm font-semibold">
              {roles.map((role) => (
                <button
                  key={role}
                  onClick={() => setSelectedRole(role)}
                  className={`py-2 rounded-xl z-10 ${selectedRole === role ? "text-white" : "text-gray-700"
                    }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="flex flex-col justify-center px-5 py-8 sm:px-8 sm:py-10">
          {/* Mobile Header (Logo + Role switch) */}
          <div className="flex flex-col items-center  text-center mb-8 md:hidden">
            <div className="h-14 w-14 rounded-xl bg-blue-600 text-white flex items-center justify-center text-2xl mb-3">
              🎓
            </div>
            <h1 className="text-xl font-semibold">EduManage</h1>
            <p className="text-sm text-gray-500">
              School Management System
            </p>

            <div className="relative mt-5 w-full max-w-xs p-1 bg-gray-200 rounded-2xl shadow-inner">
              <div
                className="absolute top-1 h-[calc(100%-8px)] w-1/3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl transition-all"
                style={{ transform: `translateX(${selectedIndex * 96}%)` }}/>
              <div className="relative grid grid-cols-3 text-sm font-semibold">
                {roles.map((role) => (
                  <button
                    key={role}
                    onClick={() => setSelectedRole(role)}
                    className={`py-2 rounded-xl z-10 ${selectedRole === role ? "text-white" : "text-gray-700"
                      }`}>
                    {role}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <h2 className="text-xl font-semibold text-center mb-6">
            Login to your account
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
               placeholder={selectedRole === "Admin" ? "User ID" : "User ID"}
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
              required/>

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
              required
            />

            {!showOtp && (
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition"
              >
                Login
              </button>
            )}
          </form>

          {/* OTP Section */}
          {showOtp && (
            <div className="mt-6 border-t pt-6 space-y-4 text-center">
              <h3 className="text-lg font-semibold">Enter OTP</h3>

              <input
                type="text"
                maxLength={6}
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                className="w-full border rounded-lg px-4 py-3 text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-green-200"
              />

              <div className="text-sm text-gray-500">
                Expires in: {timer}s
              </div>

              <button
                onClick={handleVerifyOtp}
                className="w-full bg-green-600 text-white py-2.5 rounded-lg hover:bg-green-700 transition"
              >
                Verify OTP
              </button>

              {/* Resend Button */}
              <button
                onClick={sendOtp}
                disabled={timer > 0}
                className={`w-full py-2 rounded-lg text-sm font-medium transition ${timer > 0
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
              >
                {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
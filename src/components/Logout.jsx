import { useNavigate } from "react-router";
import { LogOut } from "lucide-react";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.setItem("isLoggedIn", "false");
    navigate("/");
  };

  const handleStay = () => {
    navigate(-1); // go back to previous screen
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[90%] max-w-sm rounded-2xl shadow-xl p-6 text-center">

        {/* Icon */}
        <div className="mx-auto mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <LogOut size={22} />
        </div>

        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-800">
          Ready to leave?
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 mt-2">
          Any unsaved changes in your dashboard may be lost.
        </p>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3">
          <button
            onClick={handleLogout}
            className="w-full py-2 rounded-lg bg-red-600 text-white font-medium transition"
          >
            Logout
          </button>

          <button
            onClick={handleStay}
            className="w-full py-2 rounded-lg text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            Stay Logged In
          </button>
        </div>
      </div>
    </div>
  );
};

export default Logout;
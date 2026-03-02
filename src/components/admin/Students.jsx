import React from "react";
import { HiViewGrid } from "react-icons/hi";
import { IoSearch } from "react-icons/io5";
import StudentDetails from "../StudentDetails";
import { useStudent } from "../../CONTEXT/StudentContext";

const Students = () => {
  const {
    searchInput,
    setSearchInput,
    selectedClass,
    setSelectedClass,
    handleSearchStudent,
    filteredStudents,

    // 👁 view
    handleViewDetails,
    selectedStudent,
    isDetailOpen,
    closeDetailModal,
  } = useStudent();

  return (
    <div className="w-full h-full bg-gray-100 p-5 space-y-5">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Students</h1>
      </div>

      <div className="w-full bg-white rounded-2xl p-3">
        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between p-5 gap-4 border-b">
          <h2 className="text-xl font-semibold">All Students List</h2>

          <div className="flex flex-col md:flex-row gap-3 md:items-center">
            {/* Search */}
            <div className="flex w-full md:w-auto">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="flex-1 md:w-64 p-2 bg-gray-100 border border-gray-200 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Search students..."
              />
              <button
                onClick={handleSearchStudent}
                className="bg-gray-200 px-4 rounded-r-md hover:bg-gray-300"
              >
                <IoSearch />
              </button>
            </div>

            {/* Class Filter */}
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="p-2 bg-gray-100 border border-gray-200 rounded-md md:w-48 focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              <option value="All">All Classes</option>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((c) => (
                <option key={c} value={String(c)}>
                  Class {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Student Cards */}
        <div className="h-[63vh] overflow-y-auto hide-scrollbar p-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <div
                  key={student.id}
                  className="bg-gray-50 rounded-xl shadow-sm p-4 text-center flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition"
                >
                  {/* Avatar */}
                  <img
                    src={
                      student.img ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        student.name
                      )}&size=64&background=10b981&color=fff`
                    }
                    alt={student.name}
                    className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
                  />

                  {/* Info */}
                  <div className="flex-1">
                    <h2 className="text-base font-semibold">
                      {student.name}
                    </h2>
                    <p className="text-gray-500 text-sm">
                      Class: {student.class}
                      {student.division && ` - ${student.division}`}
                    </p>
                    <p className="text-gray-500 text-sm">
                      Phone: {student.phone || "—"}
                    </p>
                  </div>

                  {/* View Button */}
                  <div className="flex justify-center mt-4 text-lg">
                    <button
                      onClick={() => handleViewDetails(student)}
                      className=" shadow-md px-3 py-1 rounded-md hover:bg-gray-100"
                      title="View Details"
                    >
                      <HiViewGrid />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500 py-10">
                No students found
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Student Details Modal */}
      {isDetailOpen && (
        <StudentDetails
          student={selectedStudent}
          onClose={closeDetailModal}
        />
      )}
    </div>
  );
};

export default Students;
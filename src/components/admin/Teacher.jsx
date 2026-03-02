import React, { useState } from "react";
import { AiFillEdit, AiFillDelete } from "react-icons/ai";
import { HiViewGrid } from "react-icons/hi";
import { IoSearch } from "react-icons/io5";
import TeachersForm from "../admin/Teacherform";
import { useSchool } from "../../CONTEXT/SchoolContext";
import TeacherDetail from "../TeacherDetail";

const Teacher = () => {
    const {
        searchInput,
        setSearchInput,
        selectedSubject,
        setSelectedSubject,
        handleSearchTeach,
        deleteTeacher,
        filteredTeachers,
        setEditingTeacher,
        isOpen,
        setIsOpen
    } = useSchool();

    // State for detail modal
    const [selectedTeacher, setSelectedTeacher] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const handleViewDetails = (teacher) => {
        setSelectedTeacher(teacher);
        setIsDetailOpen(true);
    };

    const closeDetailModal = () => {
        setIsDetailOpen(false);
        setSelectedTeacher(null);
    };

    if (isOpen) {
        return <TeachersForm />;
    }

    return (
        <div className="w-full bg-gray-100 p-5 space-y-5 min-h-screen">
            {/* Page Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Teachers</h1>
                <button
                    className="bg-white text-black px-5 py-2 rounded-lg shadow-sm hover:bg-blue-600 hover:text-white transition"
                    onClick={() => setIsOpen(true)}
                >
                    Add New +
                </button>
            </div>

            {/* Card Container */}
            <div className="w-full bg-white rounded-2xl shadow-sm p-3 min-h-full">
                {/* List Header */}
                <div className="flex flex-col md:flex-row justify-between p-6 border-b">
                    <h2 className="text-xl font-semibold">All Teachers List</h2>

                    {/* Filters */}
                    <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-end mt-4 md:mt-0">
                        {/* Search */}
                        <div className="flex w-full md:w-auto">
                            <input
                                type="text"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                placeholder="Search teachers..."
                                className="flex-1 md:w-64 p-2 bg-gray-100 border border-gray-200 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-200"
                            />
                            <button
                                onClick={handleSearchTeach}
                                className="bg-gray-200 px-4 rounded-r-md hover:bg-gray-300 transition"
                            >
                                <IoSearch />
                            </button>
                        </div>

                        {/* Subject Filter */}
                        <select
                            value={selectedSubject}
                            onChange={(e) => setSelectedSubject(e.target.value)}
                            className="p-2 bg-gray-100 border border-gray-200 rounded-md md:w-48 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        >
                            <option value="All Subjects">All Subjects</option>
                            <option value="Physics">Physics</option>
                            <option value="Mathematics">Mathematics</option>
                            <option value="Chemistry">Chemistry</option>
                            <option value="Biology">Biology</option>
                            <option value="English">English</option>
                            <option value="Computer Science">Computer Science</option>
                        </select>
                    </div>
                </div>

                {/* Grid Body */}
                <div className="h-[65vh] overflow-y-auto p-5 hide-scrollbar">

                    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">

                        {filteredTeachers.length > 0 ? (
                            filteredTeachers.map((teacher) => (
                                <div
                                    key={teacher.id}
                                    className="bg-gray-50 rounded-xl shadow-sm p-4 text-center flex flex-col justify-between h-full hover:shadow-md hover:-translate-y-1 transition duration-200"
                                >
                                    {/* Image */}
                                    <img
                                        src={teacher.img}
                                        alt={teacher.name}
                                        className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                                    />

                                    {/* Details */}
                                    <div className="flex-1">
                                        <div className="flex items-center justify-center gap-2">
                                            <h2 className="text-lg font-semibold">
                                                {teacher.name}
                                            </h2>

                                            {teacher.isHOD && (
                                                <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                                                    HOD
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-gray-600 text-sm mt-1">
                                            Subject: {teacher.subject}
                                        </p>
                                        <p className="text-gray-500 text-sm">
                                            Phone: {teacher.phone}
                                        </p>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex justify-center gap-2 mt-4 text-lg">
                                        <button
                                            onClick={() => {
                                                setEditingTeacher(teacher);   // pass selected teacher
                                                setIsOpen(true);            // open form
                                            }}
                                            className="bg-white shadow-sm px-3 py-1 rounded-md hover:bg-gray-100 transition">
                                            <AiFillEdit />
                                        </button>
                                        <button
                                            onClick={() => {
                                                if (window.confirm(`Delete ${teacher.name}?`)) {
                                                    deleteTeacher(teacher.id);
                                                }
                                            }}
                                            className="bg-white shadow-sm px-3 py-1 rounded-md hover:bg-gray-100 transition">
                                            <AiFillDelete />
                                        </button>
                                       
                                        <button
                                            onClick={() => handleViewDetails(teacher)}
                                            className="bg-white shadow-sm px-3 py-1 rounded-md hover:bg-gray-100 transition"
                                            title="View Details"
                                        >
                                            <HiViewGrid />
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="col-span-full text-center text-gray-500 py-10">
                                No Teachers found
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Detail Modal */}
            {isDetailOpen && (
                <TeacherDetail
                    teacher={selectedTeacher}
                    onClose={closeDetailModal}
                />
            )}
        </div>
    );
};

export default Teacher;
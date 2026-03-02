import React from 'react';
import { 
  AiOutlineClose, 
  AiOutlineMail, 
  AiOutlinePhone, 
  AiOutlineEnvironment,
  AiOutlineUser,
  AiOutlineCalendar
} from 'react-icons/ai';
import { 
  MdSubject, 
  MdPerson,
  MdEmail,
  MdPhone,
  MdCake,
  MdWork,
  MdSchool
} from 'react-icons/md';
import { HiLocationMarker } from 'react-icons/hi';
import { FaGraduationCap } from 'react-icons/fa';

const TeacherDetail = ({ teacher, onClose }) => {
  if (!teacher) return null;

  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Teacher Details</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <AiOutlineClose size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          
          {/* Profile Section */}
          <div className="flex items-center gap-4 pb-6 mb-6 border-b border-gray-100">
            <img 
              src={teacher.img || `https://ui-avatars.com/api/?name=${encodeURIComponent(teacher.name)}&size=100&background=4f46e5&color=fff&bold=true`}
              alt={teacher.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
            />
            
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{teacher.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <MdSubject className="text-blue-600" />
                <span className="text-gray-600">{teacher.subject} Teacher</span>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="space-y-4">
            
            {/* Personal Information */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                <MdPerson className="text-blue-600" />
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-gray-500">Gender</p>
                  <p className="text-sm font-medium text-gray-800 capitalize">
                    {teacher.gender || 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Date of Birth</p>
                  <p className="text-sm font-medium text-gray-800">
                    {formatDate(teacher.dob)}
                  </p>
                </div>
                <div>
                  
                </div>
                {teacher.qualification && (
                  <div>
                    <p className="text-xs text-gray-500">Qualification</p>
                    <p className="text-sm font-medium text-gray-800">
                      {teacher.qualification}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                <AiOutlinePhone className="text-blue-600" />
                Contact Information
              </h3>
              <div className="space-y-2">
                {teacher.phone && (
                  <div className="flex items-center gap-3">
                    <MdPhone className="text-gray-400 text-sm" />
                    <p className="text-sm text-gray-800">{teacher.phone}</p>
                  </div>
                )}
                {teacher.email && (
                  <div className="flex items-center gap-3">
                    <MdEmail className="text-gray-400 text-sm" />
                    <p className="text-sm text-gray-800">{teacher.email}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Address Information */}
            {(teacher.address || teacher.location || teacher.district || teacher.pincode) && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                  <HiLocationMarker className="text-blue-600" />
                  Address Information
                </h3>
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <AiOutlineEnvironment className="text-gray-400 text-sm mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-800">
                        {teacher.address && <span>{teacher.address}</span>}
                        {teacher.location && <span>, {teacher.location}</span>}
                        {teacher.district && <span>, {teacher.district}</span>}
                      </p>
                      {teacher.pincode && (
                        <p className="text-xs text-gray-500 mt-1">
                          PIN: {teacher.pincode}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Professional Information */}
            {teacher.experience && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                  <MdWork className="text-blue-600" />
                  Professional Information
                </h3>
                <div>
                  <p className="text-xs text-gray-500">Experience</p>
                  <p className="text-sm font-medium text-gray-800">
                    {teacher.experience} years
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDetail;
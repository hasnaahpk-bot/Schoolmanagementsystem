import React from 'react';
import { 
  AiOutlineClose, 
  AiOutlineMail, 
  AiOutlinePhone, 
  AiOutlineEnvironment 
} from 'react-icons/ai';
import { 
  MdPerson, 
  MdEmail,
  MdPhone,
  MdCake,
  MdClass,
  MdPeople
} from 'react-icons/md';
import { HiLocationMarker, HiIdentification } from 'react-icons/hi';
import { FaUserGraduate, FaVenusMars } from 'react-icons/fa';

const StudentDetails = ({ student, onClose }) => {
  if (!student) return null;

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
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto hide-scrollbar shadow-xl">
        
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Student Details</h2>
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
              src={student.img || `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&size=100&background=10b981&color=fff&bold=true`}
              alt={student.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
            />
            
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{student.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <FaUserGraduate className="text-emerald-600" />
                <span className="text-gray-600">
                  Class {student.class}-{student.division}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                <HiIdentification className="text-gray-400" />
                <span>Student ID: {student.id || 'Not assigned'}</span>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="space-y-4">
            
            {/* Personal Information */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                <MdPerson className="text-emerald-600" />
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-gray-500">Gender</p>
                  <p className="text-sm font-medium text-gray-800 capitalize">
                    {student.gender || 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Date of Birth</p>
                  <p className="text-sm font-medium text-gray-800">
                    {formatDate(student.dob)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Class & Division</p>
                  <p className="text-sm font-medium text-gray-800">
                    Class {student.class} - {student.division}
                  </p>
                </div>
                <div>
                
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                <AiOutlinePhone className="text-emerald-600" />
                Contact Information
              </h3>
              <div className="space-y-2">
                {student.phone && (
                  <div className="flex items-center gap-3">
                    <MdPhone className="text-gray-400 text-sm" />
                    <p className="text-sm text-gray-800">{student.phone}</p>
                  </div>
                )}
                {student.email && (
                  <div className="flex items-center gap-3">
                    <MdEmail className="text-gray-400 text-sm" />
                    <p className="text-sm text-gray-800">{student.email}</p>
                  </div>
                )}
                {!student.phone && !student.email && (
                  <p className="text-sm text-gray-500 italic">No contact information provided</p>
                )}
              </div>
            </div>

            {/* Address Information */}
            {(student.address || student.location || student.district || student.pincode) && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                  <HiLocationMarker className="text-emerald-600" />
                  Address Information
                </h3>
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <AiOutlineEnvironment className="text-gray-400 text-sm mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-800">
                        {student.address && <span>{student.address}</span>}
                        {student.location && <span>, {student.location}</span>}
                        {student.district && <span>, {student.district}</span>}
                      </p>
                      {student.pincode && (
                        <p className="text-xs text-gray-500 mt-1">
                          PIN: {student.pincode}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Parent Details - Exactly matching the form fields */}
            {(student.fatherName || student.motherName || 
              student.fatherContact || student.motherContact || 
              student.fatherOccupation || student.annualIncome) && (
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                  <MdPeople className="text-emerald-600" />
                  Parent Details
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Father's Details - left column */}
                  <div className="space-y-3">
                    {student.fatherName && (
                      <div>
                        <p className="text-xs text-gray-500">Father's Name</p>
                        <p className="text-sm font-medium text-gray-800">{student.fatherName}</p>
                      </div>
                    )}
                    {student.fatherContact && (
                      <div>
                        <p className="text-xs text-gray-500">Father's Phone</p>
                        <p className="text-sm text-gray-800">{student.fatherContact}</p>
                      </div>
                    )}
                    {student.fatherOccupation && (
                      <div>
                        <p className="text-xs text-gray-500">Father's Occupation</p>
                        <p className="text-sm text-gray-800">{student.fatherOccupation}</p>
                      </div>
                    )}
                  </div>
                  
                  {/* Mother's Details - right column */}
                  <div className="space-y-3">
                    {student.motherName && (
                      <div>
                        <p className="text-xs text-gray-500">Mother's Name</p>
                        <p className="text-sm font-medium text-gray-800">{student.motherName}</p>
                      </div>
                    )}
                    {student.motherContact && (
                      <div>
                        <p className="text-xs text-gray-500">Mother's Phone</p>
                        <p className="text-sm text-gray-800">{student.motherContact}</p>
                      </div>
                    )}
                    {student.annualIncome && (
                      <div>
                        <p className="text-xs text-gray-500">Annual Income</p>
                        <p className="text-sm text-gray-800">₹ {student.annualIncome}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
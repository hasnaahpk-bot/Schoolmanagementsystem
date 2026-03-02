import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";

const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const STORAGE_KEY = "students_data";
  const EXPIRY_DAYS = 4;

  const [students, setStudents] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  // 🔍 Search states
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("All");

  // 👁 View modal states (MISSING BEFORE)
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // ---------------- LOAD FROM STORAGE ----------------
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));

      if (stored) {
        if (Date.now() < stored.expiry) {
          setStudents(stored.data);
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch (error) {
      console.error("Error loading students:", error);
    }

    setIsLoaded(true);
  }, []);

  // ---------------- SAVE TO STORAGE ----------------
  useEffect(() => {
    if (!isLoaded) return;

    const expiryTime =
      Date.now() + EXPIRY_DAYS * 24 * 60 * 60 * 1000;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        data: students,
        expiry: expiryTime,
      })
    );
  }, [students, isLoaded]);

  // ---------------- CRUD ----------------
  const addStudent = (student) => {
    const newStudent = {
      id: student.id || Date.now(),
      ...student,
      img: student.img
        ? student.img
        : `https://ui-avatars.com/api/?name=${encodeURIComponent(
            student.name
          )}`,
    };

    setStudents((prev) => [...prev, newStudent]);
  };

  const updateStudent = (updatedStudent) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === updatedStudent.id ? updatedStudent : s
      )
    );
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  // ---------------- SEARCH ----------------
  const handleSearchStudent = () => {
    setSearchQuery(searchInput);
  };

  // ---------------- VIEW DETAILS (FIX) ----------------
  const handleViewDetails = (student) => {
    setSelectedStudent(student);
    setIsDetailOpen(true);
  };

  const closeDetailModal = () => {
    setSelectedStudent(null);
    setIsDetailOpen(false);
  };

  // ---------------- FILTER ----------------
  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return students.filter((student) => {
      const nameMatch =
        query === "" ||
        student.name?.toLowerCase().includes(query);

      const classMatch =
        selectedClass === "All" ||
        student.class === selectedClass;

      return nameMatch && classMatch;
    });
  }, [students, searchQuery, selectedClass]);

  return (
    <StudentContext.Provider
      value={{
        // data
        students,
        filteredStudents,

        // CRUD
        addStudent,
        updateStudent,
        deleteStudent,

        // edit
        editingStudent,
        setEditingStudent,

        // search
        searchInput,
        setSearchInput,
        handleSearchStudent,
        selectedClass,
        setSelectedClass,

        // 👁 view modal
        selectedStudent,
        isDetailOpen,
        handleViewDetails,
        closeDetailModal,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export const useStudent = () => useContext(StudentContext);
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";

const SchoolContext = createContext();

export const SchoolProvider = ({ children }) => {
  const STORAGE_KEY = "teachers_data";
  const EXPIRY_DAYS = 4;

  // ---------------- DATA ----------------
  const [teachers, setTeachers] = useState([]);

  // ---------------- SEARCH ----------------
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] =
    useState("All Subjects");

  // ---------------- UI ----------------
  const [isOpen, setIsOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] =
    useState(null);

  const [isLoaded, setIsLoaded] = useState(false);

  // ===============================
  // LOAD FROM LOCAL STORAGE
  // ===============================
  useEffect(() => {
    try {
      const stored = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      );

      if (stored) {
        if (Date.now() < stored.expiry) {
          setTeachers(stored.data || []);
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch (error) {
      console.error("Error loading teachers:", error);
    }

    setIsLoaded(true);
  }, []);

  // ===============================
  // SAVE TO LOCAL STORAGE
  // ===============================
  useEffect(() => {
    if (!isLoaded) return;

    const expiry =
      Date.now() +
      EXPIRY_DAYS * 24 * 60 * 60 * 1000;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        data: teachers,
        expiry,
      })
    );
  }, [teachers, isLoaded]);

  // ===============================
  // APPLY SEARCH (ICON CLICK)
  // ===============================
  const handleSearchTeach = () => {
    setSearchQuery(searchInput);
  };

  // ===============================
  // FILTERED TEACHERS (DERIVED STATE)
  // ===============================
  const filteredTeachers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return teachers.filter((teacher) => {
      const searchMatch =
        query === "" ||
        teacher.name
          ?.toLowerCase()
          .includes(query) ||
        teacher.subject
          ?.toLowerCase()
          .includes(query) ||
        teacher.phone?.includes(query);

      const subjectMatch =
        selectedSubject === "All Subjects" ||
        teacher.subject === selectedSubject;

      return searchMatch && subjectMatch;
    });
  }, [teachers, searchQuery, selectedSubject]);

  // ===============================
  // CRUD FUNCTIONS
  // ===============================
  const addTeacher = (teacher) => {
    const newTeacher = {
      id: Date.now(),
      ...teacher,
      img: teacher.img
        ? teacher.img
        : `https://ui-avatars.com/api/?name=${encodeURIComponent(
            teacher.name
          )}`,
    };

    setTeachers((prev) => [...prev, newTeacher]);
  };

  const updateTeacher = (updatedTeacher) => {
    setTeachers((prev) =>
      prev.map((t) =>
        t.id === updatedTeacher.id
          ? updatedTeacher
          : t
      )
    );
  };

  const deleteTeacher = (id) => {
    setTeachers((prev) =>
      prev.filter((t) => t.id !== id)
    );
  };

  return (
    <SchoolContext.Provider
      value={{
        // ================= DATA =================
        teachers,              // ✅ needed for StatsCard
        filteredTeachers,

        // ================= SEARCH =================
        searchInput,
        setSearchInput,
        handleSearchTeach,
        selectedSubject,
        setSelectedSubject,

        // ================= CRUD =================
        addTeacher,
        updateTeacher,
        deleteTeacher,

        // ================= UI =================
        isOpen,
        setIsOpen,
        editingTeacher,
        setEditingTeacher,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => useContext(SchoolContext);
import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

const INITIAL_CLASSES = [
  { id: '3A', name: '3A', subjects: ['DBMS', 'CN', 'OS', 'Maths'] },
  { id: '3B', name: '3B', subjects: ['DBMS', 'CN', 'OS', 'Maths'] },
];

const INITIAL_FACULTY = [
  { id: 1, name: 'Prof. Ramesh', subject: 'DBMS', class: '3A', type: 'Theory', hours: 4 },
  { id: 2, name: 'Prof. Suresh', subject: 'CN', class: '3A', type: 'Theory', hours: 4 },
  { id: 3, name: 'Dr. Priya', subject: 'OS', class: '3A', type: 'Lab', hours: 3 },
];

export const AppProvider = ({ children }) => {
  const [classes, setClasses] = useState(INITIAL_CLASSES);
  const [faculty, setFaculty] = useState(INITIAL_FACULTY);
  const [subjects, setSubjects] = useState(['DBMS', 'CN', 'OS', 'Maths', 'CO', 'DS']);

  const addClass = (newClass) => {
    setClasses([...classes, { id: newClass, name: newClass, subjects: [] }]);
  };

  const addFaculty = (newFaculty) => {
    setFaculty([...faculty, { ...newFaculty, id: Date.now() }]);
  };

  const removeFaculty = (id) => {
    setFaculty(faculty.filter(f => f.id !== id));
  };

  return (
    <AppContext.Provider value={{
      classes,
      faculty,
      subjects,
      addClass,
      addFaculty,
      removeFaculty
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);

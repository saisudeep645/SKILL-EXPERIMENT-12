import { useEffect, useState } from 'react';
import AddStudent from './components/AddStudent';
import StudentList from './components/StudentList';
import {
  addStudent,
  updateStudent
} from './services/studentService';

function App() {
  const [editingStudent, setEditingStudent] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmitStudent = async (studentData) => {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, studentData);
        setEditingStudent(null);
      } else {
        await addStudent(studentData);
      }
      setRefreshKey((prev) => prev + 1);
      setErrorMessage('');
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Operation failed.');
    }
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
  };

  const handleDeleteEditingStudent = (deletedId) => {
    if (editingStudent && editingStudent.id === deletedId) {
      setEditingStudent(null);
    }
  };

  useEffect(() => {
    setErrorMessage('');
  }, [refreshKey]);

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>
      {errorMessage && <p className="error-message">{errorMessage}</p>}
      <div className="content-grid">
        <AddStudent
          onSubmitStudent={handleSubmitStudent}
          editingStudent={editingStudent}
          onCancelEdit={handleCancelEdit}
        />
        <StudentList
          refreshKey={refreshKey}
          onEditStudent={handleEditStudent}
          onDeleteStudent={handleDeleteEditingStudent}
          onError={setErrorMessage}
        />
      </div>
    </div>
  );
}

export default App;

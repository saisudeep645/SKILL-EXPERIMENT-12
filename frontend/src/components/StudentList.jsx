import { useEffect, useState } from 'react';
import { deleteStudent, getStudents } from '../services/studentService';

function StudentList({ refreshKey, onEditStudent, onDeleteStudent, onError }) {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {
      const response = await getStudents();
      setStudents(response.data);
      onError('');
    } catch (error) {
      onError('Could not load students. Ensure backend is running on port 8080.');
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      setStudents((prev) => prev.filter((student) => student.id !== id));
      onDeleteStudent(id);
      onError('');
    } catch (error) {
      onError(error.response?.data?.message || 'Delete failed.');
    }
  };

  return (
    <div className="student-list">
      <h2>Student List</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty-state">
                No students available.
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td className="actions">
                  <button onClick={() => onEditStudent(student)}>Update</button>
                  <button className="danger" onClick={() => handleDelete(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;

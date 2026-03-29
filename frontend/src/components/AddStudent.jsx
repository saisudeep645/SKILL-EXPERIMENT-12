import { useEffect, useState } from 'react';

const initialFormState = {
  name: '',
  email: '',
  course: ''
};

function AddStudent({ onSubmitStudent, editingStudent, onCancelEdit }) {
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        email: editingStudent.email,
        course: editingStudent.course
      });
    } else {
      setFormData(initialFormState);
    }
  }, [editingStudent]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmitStudent(formData);
    setFormData(initialFormState);
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>{editingStudent ? 'Update Student' : 'Add Student'}</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="course"
        placeholder="Course"
        value={formData.course}
        onChange={handleChange}
        required
      />

      <div className="form-actions">
        <button type="submit">{editingStudent ? 'Update' : 'Add'}</button>
        {editingStudent && (
          <button type="button" className="secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default AddStudent;

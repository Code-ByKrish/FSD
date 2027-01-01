import { useEffect, useState } from 'react';
import { api } from './api/client';

const initialForm = {
  rollNumber: '',
  name: '',
  email: '',
  department: 'CSE',
  semester: 3,
};

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadStudents() {
    try {
      setLoading(true);
      const res = await api.getStudents();
      setStudents(res.data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const payload = { ...form, semester: Number(form.semester) };
      if (editingId) {
        await api.updateStudent(editingId, payload);
      } else {
        await api.createStudent(payload);
      }
      setForm(initialForm);
      setEditingId(null);
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(student) {
    setEditingId(student._id);
    setForm({
      rollNumber: student.rollNumber,
      name: student.name,
      email: student.email,
      department: student.department,
      semester: student.semester,
    });
    setError('');
  }

  function handleCancelEdit() {
    setEditingId(null);
    setForm(initialForm);
    setError('');
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this student record?')) return;
    setError('');
    try {
      await api.deleteStudent(id);
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Student Management System</h1>
        <p>ABES Engineering College &bull; B.Tech CSE Semester 3</p>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <section className="card">
        <h2>{editingId ? 'Update Student' : 'Add New Student'}</h2>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Roll Number</label>
            <input
              className="input"
              type="text"
              placeholder="CSE2401"
              value={form.rollNumber}
              onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Full Name</label>
            <input
              className="input"
              type="text"
              placeholder="Aarav Sharma"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              className="input"
              type="email"
              placeholder="aarav@campus.edu"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Department</label>
            <select
              className="select"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            >
              <option value="CSE">CSE</option>
              <option value="IT">IT</option>
              <option value="ECE">ECE</option>
              <option value="AI&DS">AI&DS</option>
              <option value="ME">ME</option>
              <option value="CE">CE</option>
            </select>
          </div>
          <div className="form-group">
            <label>Semester</label>
            <input
              className="input"
              type="number"
              min="1"
              max="8"
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Student' : 'Add Student'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <h2>All Students ({students.length})</h2>
        {loading ? (
          <p className="muted">Loading students...</p>
        ) : students.length === 0 ? (
          <p className="muted">No student records found.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td><strong>{student.rollNumber}</strong></td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.department}</td>
                    <td>{student.semester}</td>
                    <td>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(student._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

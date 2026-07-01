import React, { useState } from "react";
import studentsData from "./Students";

function StudentManager() {
  const [students, setStudents] = useState(studentsData);
  const [showData, setShowData] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  // Delete Handler
  const handleDelete = (id) => {
    const filteredStudents = students.filter((student) => student.id !== id);
    setStudents(filteredStudents);
  };

  // Start Editing Handler
  const handleEditClick = (student) => {
    setEditingId(student.id);
    setEditFormData({ ...student });
  };

  // Track Form Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({
      ...editFormData,
      [name]:
        name === "courses" ? value.split(",").map((c) => c.trim()) : value,
    });
  };

  // Save Changes Handler
  const handleSave = (id) => {
    const updatedStudents = students.map((student) =>
      student.id === id ? { ...student, ...editFormData } : student,
    );
    setStudents(updatedStudents);
    setEditingId(null);
  };

  // Cancel Editing
  const handleCancel = () => {
    setEditingId(null);
  };

  return (
    <>
      <button onClick={() => setShowData(!showData)}>
        {showData ? "Hide" : "Show"} All the Student details
      </button>

      {showData && (
        <div>
          <table
            border="1"
            style={{ marginTop: "15px", width: "100%", textAlgin: "left" }}
          >
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Roll Number</th>
                <th>Courses</th>
                <th>Age</th>
                <th>Grade</th>
                <th>Address</th>
                <th>Enrollment Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  {editingId === student.id ? (
                    <>
                      <td>{student.id}</td>
                      <td>
                        <input
                          type="text"
                          name="name"
                          value={editFormData.name}
                          onChange={handleInputChange}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          name="rollNumber"
                          value={editFormData.rollNumber}
                          onChange={handleInputChange}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          name="courses"
                          value={editFormData.courses?.join(", ")}
                          onChange={handleInputChange}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          name="age"
                          value={editFormData.age}
                          onChange={handleInputChange}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          name="grade"
                          value={editFormData.grade}
                          onChange={handleInputChange}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          name="address"
                          value={editFormData.address}
                          onChange={handleInputChange}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          name="enrollmentYear"
                          value={editFormData.enrollmentYear}
                          onChange={handleInputChange}
                        />
                      </td>
                      <td>
                        <button onClick={() => handleSave(student.id)}>
                          Save
                        </button>
                        <button onClick={handleCancel}>Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.rollNumber}</td>
                      <td>{student.courses?.join(", ")}</td>
                      <td>{student.age}</td>
                      <td>{student.grade}</td>
                      <td>{student.address}</td>
                      <td>{student.enrollmentYear}</td>
                      <td>
                        <button onClick={() => handleEditClick(student)}>
                          Edit
                        </button>
                        <button onClick={() => handleDelete(student.id)}>
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default StudentManager;

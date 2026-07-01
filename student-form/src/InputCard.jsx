import React, { useState } from 'react';
import Students from './Students';

const InputCard = () => {
  const [name, setName] = useState('');
  const [roll, setRoll] = useState('');
  const [courses, setCourses] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const studentData = {
      name: name.trim(),
      roll: roll.trim(),
      courses: courses
        .split(',')
        .map((course) => course.trim())
        .filter(Boolean),
    };

    if (Array.isArray(Students)) {
      Students.push(studentData);
      setMessage('Student saved to Students.js');
    } else {
      setMessage('Unable to save student. Check Students.js export.');
    }

    setName('');
    setRoll('');
    setCourses('');
  };

  return (
    <div>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="roll">Roll:</label>
          <input
            id="roll"
            type="text"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="courses">Courses (comma separated):</label>
          <input
            id="courses"
            type="text"
            value={courses}
            onChange={(e) => setCourses(e.target.value)}
            required
          />
        </div>
        <button type="submit">Save Student</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default InputCard;

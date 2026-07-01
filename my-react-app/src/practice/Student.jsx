import React from "react";

export function Student({ student }) {
  return (
    <>
      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          margin: "10px",
          borderRadius: "5px",
        }}
      >
        <h3>Id: {student.id}</h3>
        <p>Name: {student.name}</p>
        <p>Age: {student.age}</p>
        <ul>
          {student.courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

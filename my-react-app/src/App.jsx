import { Student } from "./practice/Student";
import { students } from "./Data/StudentData";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

export function App(){
  return (
    <div>
      <h1> Student Details</h1>
      {students.map((student) => (
        <Student key={student.id} student={student}/>
      ))}
    </div>
  );
}
import React, { useEffect, useState } from "react";
import axios from "axios";

const StudentList = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/students")
      .then(res => setStudents(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Student List</h2>
      <table border="1">
        <tr>
          <th>S.No</th>
          <th>Name</th>
          <th>Course</th>
        </tr>
        {
          students.map((s, index) => (
            <tr key={index}>
              <td>{s.sno}</td>
              <td>{s.sname}</td>
              <td>{s.scourse}</td>
              <td>{s.Lamun}</td>
              <td>{s.Pamun}</td>
              <td>{s.Mamun}</td>
            </tr>
          ))
        }
      </table>
    </div>
  );
};

export default StudentList;
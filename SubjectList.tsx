import React from "react";
let subjectsList: string[] =["Toán", "Văn", "Anh", "Hóa", "Sinh"];
function SubjectList(){
  return (
    <div>
        <h1>Danh sách môn học</h1>
        <ul>
      {subjectsList.map((subjectList , index ) => (
        <li key={index}>{subjectList}</li>

      ))}
        </ul>
        
    </div>
  )};


export default SubjectList;

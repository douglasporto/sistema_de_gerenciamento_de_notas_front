import { Statistics } from "./components/Statistics";
import { ProviderAlert } from "./hooks/ProviderAlert";
import Form from "./components/Form";
import { ContainerAlert } from "./components/ContainerAlert";
import { StudentsTable } from "./components/StudentsTable";
import { StudentEdit } from "./components/StudentEdit";
import { useState } from "react";

import "./styles/app.css";

function App() {
  const [studentEdit, setStudentEdit] = useState(null);

  const handleEditStudent = (student) => {
    setStudentEdit(student);
  };

  const handleCancelEdit = () => {
    setStudentEdit(null);
  };

  return (
    <ProviderAlert>
      <div className="container">
        <h2>👤 Cadastrar Informações do Aluno</h2>
        <ContainerAlert />
        {!studentEdit && (
          <StudentsTable handleEditStudent={handleEditStudent} />
        )}
        {studentEdit && (
          <StudentEdit studentEdit={studentEdit} handleCancelEdit={handleCancelEdit} />
        )}

        {!studentEdit && (
          <>
            <hr />
            <Statistics />
          </>
        )}
      </div>
    </ProviderAlert>
  );
}

export default App;

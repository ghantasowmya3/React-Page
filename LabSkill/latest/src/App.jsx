import Navbar from "./components/Navbar";
import StudentCard from "./components/StudentCard";
import { students } from "./Data/Students";

const App = () => {
  return (
    <div>
      <Navbar />
      <div style={{ padding: "20px" }}>
        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            course={student.course}
            year={student.year}
          />
        ))}
      </div>
    </div>
  );
};

export default App;

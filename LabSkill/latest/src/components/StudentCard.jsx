const StudentCard = ({ name, course, year }) => {
  return (
    <div style={styles.card}>
      <h3>{name}</h3>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Year:</strong> {year}</p>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #dddddd",
    
    borderRadius: "8px",
    
  }
};

export default StudentCard;

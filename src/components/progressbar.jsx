import { useSelector } from "react-redux";

function ProgressBar() {
  const form = useSelector((state) => state.form);

  const sections = [
    form.personalInfo,
    form.address,
    form.education,
    form.experience,
    form.hobby,
  ];

  const completed = sections.filter(
    (section) => Object.keys(section).length > 0
  ).length;

  const total = sections.length;

  const percentage = Math.round((completed / total) * 100);

  return (
    <div style={{ width: "100%", marginBottom: "20px" }}>
      <div
        style={{
          height: "10px",
          background: "#eee",
          borderRadius: "5px",
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            background: "green",
            borderRadius: "5px",
            transition: "0.3s",
          }}
        ></div>
      </div>
      <p>{percentage}% Completed</p>
    </div>
  );
}

export default ProgressBar;
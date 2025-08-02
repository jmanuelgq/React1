import type { Student } from "../data";

type StudentCardProps = Omit<Student, "username">;

function StudentCard({name, position, score}: StudentCardProps){
  // let studentStatus: ReactElement;
  // if(score>11){
  //   studentStatus = <span className="passed">Student passed</span>
  // } else {
  //   studentStatus = <span className="not-passed">Student Failed</span>
  // }
  return(
    <li className="card">
      <h2>{name}</h2>
      <p>{position}</p>
      <p>Score: {score}</p>
      {/* {studentStatus} */}
      {score > 10 && <span className="passed">Student passed</span>}
      {score < 11 && <span className="not-passed">Student Failed</span>}
    </li>
  )
}

export default StudentCard
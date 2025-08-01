import type { ReactNode } from 'react';
import './App.css'

// type TitleProps = {
//   title: string;
//   subtitle: string;
// }

// function Title({title}:TitleProps) {
//   return <h1>{title.toUpperCase()}</h1>
// }
// function App() {
//  return <Title title="Hello worlld" subtitle="small title"/>
// }

// function Title({children}:{children:ReactNode}) {
//   return <h1>{children}</h1>;
// }

{/* <ul className="card-list">
      <li className="card">
        <h2>Micaela</h2>
        <p>Frontend Developer</p>
      </li>
      <li className="card">
        <h2>Simon</h2>
        <p>Backend Developer</p>
      </li>
      <li className="card">
        <h2>Miguel</h2>
        <p>Fullstack Developer</p>
      </li>
    </ul> */}

type CardProps = {
  name: string;
  position: string;
  className?: string;
}

function Card({name, position, className}:CardProps) {
  return (
    <li className={className}>
      <h2>{name}</h2>
      <p>{position}</p>
    </li>
  )
};

function App() {
 return (
    <ul className="card-list">
      <Card className="card" name="Micaela" position="Frontend Developer" />
      <Card className="card" name="Simon" position="Backend Developer" />
      <Card className="card" name="Miguel" position="Fullstack Developer" />
    </ul>
 );
}

export default App

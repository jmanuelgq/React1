import './App.css'
import Form from './components/Form'
// import Card from './components/Card';
// import ContactList from './components/ContactList';
// import StudentCard from './components/StudentCard';
// import { contacts, data, studentsData } from './data';
// import { contacts } from './data';

function App() {
//  return (
//   <>
//   <h2>Students:</h2>
//     <ul className="card-list">
//       {studentsData.map((student) => {
//           return <StudentCard key={student.username} name={student.name} position={student.position} score={student.score} />;
//       })}
//     </ul>
//     <br />
//     <h2>Users:</h2>
//     <ul className="card-list">
//       {data.map((person) => {
//           return <Card key={person.username} name={person.name} position={person.position} />;
//       })}
//     </ul>
//   </>
//  );
// const numOfContacts = contacts.length;

// return numOfContacts ? <ContactList contacts={contacts} /> : <p>There aren't contacts</p>;
// return <ContactList contacts={contacts}/>
return <Form/>
}

export default App

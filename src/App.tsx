import { useState, type ChangeEvent } from 'react';
import './App.css'

///////////////////// FORMA SIMPLE ////////////////////////////////////
// function App() {
// const [mostrarPassword, setMostrarPassword] = useState<boolean>(false); 
// return (
//     <div
//       style={{ display: "flex", flexDirection: "column", maxWidth: "200px" }}
//     >
//       <label htmlFor="password">Password</label>
//       <input 
//         type={mostrarPassword ? "text" : "password"} 
//         name="password" 
//         id="password" />
//       <label>
//         <input type="checkbox"
//         checked={mostrarPassword}
//         onChange={(e) => setMostrarPassword(e.target.checked)}
//         />
//         Mostrar password
//       </label>
//     </div>
// );
// }

////////////// FORMA COMPLETA //////////////////////////////////////
type FormValues = {
  password: string;
  checkbox: boolean;
};

const initialValues: FormValues = {
  password: "",
  checkbox: false,
};

function App() {
  const [formValues, setFormValues] = useState<FormValues>(initialValues);

  function handleChange(event: ChangeEvent<HTMLInputElement>): void {
    const { name, value, type, checked } = event.target;
    setFormValues({
      ...formValues,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  return (
    <div
      style={{ display: "flex", flexDirection: "column", maxWidth: "200px" }}
    >
      <label htmlFor="password">Password</label>
      <input
        type={formValues.checkbox ? "text" : "password"}
        name="password"
        id="password"
        value={formValues.password}
        onChange={handleChange}
      />
      <label>
        <input
          type="checkbox"
          name="checkbox"
          checked={formValues.checkbox}
          onChange={handleChange}
        />
        Mostrar password
      </label>
    </div>
  );
}


export default App

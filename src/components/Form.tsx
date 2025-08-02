import { useState } from "react";

function Form() {
  const [value, setValue] = useState<string>("");

  return (
    <div>
      <h2>Form component:</h2>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}

export default Form;
import { useState } from "react";
//Input text mirror
function InputText() {
  const [textData, setText] = useState("");
  return (
    <>
      <h1>Input Text Mirroring</h1>
      <input
        type="text"
        placeholder="Enter text"
        onChange={(e) => setText(e.target.value)}
      />
      <h2> You typed: {textData} </h2>
    </>
  );
}
export default InputText;

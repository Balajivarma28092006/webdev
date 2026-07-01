import React, { useEffect, useState } from 'react'

function App() {
    const [theme, setTheme] = useState('lite');
    useEffect(() => {
        if(theme == 'lite'){
          document.body.style.backgroundColor = "pink";
          document.body.style.color = "white";
          document.body.title = "Something";
        }else{
          document.body.style.backgroundColor = "blue";
          document.body.style.color = "black";
          document.body.title = "Something black";  
        }
    }, [theme]);

     const toggleTheme = () => {
       setTheme((prevTheme) => (prevTheme === "lite" ? "dark" : "lite"));
     };

     return (
       <>
         <input type="text" placeholder="Type here..." />
         <button onClick={toggleTheme}>
           Switch to {theme === "lite" ? "Dark" : "Lite"} Mode
         </button>
       </>
     );
}

export default App;
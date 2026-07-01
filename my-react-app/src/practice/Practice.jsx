function Practice() {
  // let name ="AAAA"
  // let course = "ReactJS"
  // function showMessage(){
  //     alert ("Button Clicked");
  // }
  let fruits = ["Apple", "Banana", "Mango", "Orange"];
  return (
    <>
      {/* <div> <h1>Student details</h1>
              <h2>Name: {name}</h2>
              <h2>Course: {course}</h2>
        </div> */}

      {/* <div>
            <h1> React Button Click event</h1>
            <button onClick={showMessage}>Click Me</button>
             </div> */}

      {/* list rendering */}

      <h1> Fruits List </h1>
      <ol>
        {fruits.map((fruits, index) => (
          <li key={index}>{fruits}</li>
        ))}
      </ol>
    </>
  );
}

export default Practice;

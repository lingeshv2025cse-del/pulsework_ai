import Watches from "./components/Watches"
import Mobiles from "./components/Mobiles"
import { useState }  from "react";
function App()
{
  let[student,setStudent]=useState("kishore")
  let[age,setage]=useState(18)
  let name="kavinesh";
  function change()
  {
    setStudent("jagadeep")
    setage(65)
    name="kishore";
    console.log(name)
  }
  return(
    <>
    <h1>{student}</h1>
    <h1>{age}</h1>
    <h1>{name}</h1>
    <button onClick={change}>Change Name</button>
    </>
    
  )
}

export default App;
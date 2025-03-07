// function App() {
//   //creating promise -> fullfilled, rejected, pending
//   //promise -> object


//   const boopathi_promise = new Promise((resolve, reject) => {
//     const ticked_booked = false
//     if (ticked_booked) {
//       resolve("Pangali ticket book panten da!")
//     }
//     else {
//       reject("sry da! ticket kedaikkala")
//     }
//   });
//   boopathi_promise.then((msg) => { console.log(msg) }).catch((msg) => { console.log(msg) })

import { useState, useEffect } from "react";


//   return (
//     <>

//     </>
//   )
// }

// export default App







// const employee_details=[{},{}]

//application program interface

//API data fetching -> async, await
function App() {
  //state for showing the data
  const [employee_details, setEmployeeDetails] = useState([])

  //state for handling error
  const [error, setError] = useState(null)
  async function APIdatafetching() {
    try {
      const HTTPresponse = await fetch('http://localhost:3000/users')
      if (!HTTPresponse.ok) {
        throw new Error("Invalid API");
      }
      const originalData = await HTTPresponse.json() //array of two objects
      setEmployeeDetails(originalData)
    }
    catch (errorfromtryblock) {
      console.log(errorfromtryblock.message)
      setError(errorfromtryblock.message)
    }


  }

  useEffect(() => {
    APIdatafetching()
  }, [])

  return (
    <>
      <ul>
        {employee_details.map((item, index) => {
          return <li key={index}><h4>Hello {item.name}. your age is{item.age}</h4></li>
        })}
      </ul>
      {error && <h4>{error}</h4>}
    </>
  )
}

export default App



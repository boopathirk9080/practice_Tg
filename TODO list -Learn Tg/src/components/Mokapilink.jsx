import { useState, useEffect } from "react"



function MokApi() {


  //array of objects data -> each object - a data
  // const [listItems, setListItems] = useState([
  //   {
  //     name: "Boopathi",
  //     age: 22,
  //     gender: "Male",
  //     id: 1
  //   },
  //   {
  //     name: "Thiyagu",
  //     age: 22,
  //     gender: "Male",
  //     id: 2
  //   },
  //   {
  //     name: "Rafiq",
  //     age: 22,
  //     gender: "Male",
  //     id: 3
  //   }])



  const [listItems, setListItems] = useState([])

  //async function for API data fetching


  useEffect(() => {
    async function APIcalling() {
      try {
        const response = await fetch('https://6791d363cf994cc680478d2e.mockapi.io/Todo/User')
        if (!response.ok) {
          throw new Error("API invalid")
        }
        const data = await response.json()
        setListItems(data)
      }
      catch (error) {
        console.log(error.message)
      }
    }
    APIcalling()
  }, [])



  // API delete operation
  async function handleDelete(clicked_data_id) {

    //used to delete the data in API
    const response = await fetch(`https://6791d363cf994cc680478d2e.mockapi.io/Todo/User/${clicked_data_id}`, {
      method: 'delete'
    })
    if (!response.ok) {
      throw new Error("Unable to delete")
    }
 

    //used to delete the data in UI
    const newarr = listItems.filter((apiitem) => (
      apiitem.id !== clicked_data_id
    ))
    setListItems(newarr)


  }

  return (
    <>
      <h2>Todo list</h2>
      <ul>
        {listItems.map((item, index) => (
          <li key={index}>
            {item.name}
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default MokApi

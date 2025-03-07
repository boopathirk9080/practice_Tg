import { useState, useEffect, useRef } from "react";

function MokTest() {
    const [datafromApiUsingUseState, setdatafromApiUsingUseState] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [inputAge, setInputAge] = useState("")
    const [editingId, setEditingId] = useState(null);
    // Fetch data from the API
    async function fetchfunction() {
        try {
            const resorce = await fetch('https://678fcf3549875e5a1a93731f.mockapi.io/TodoAPI/todolistAPI');
            if (!resorce.ok) {
                throw new Error("API Invalid");
            }
            const reciveData = await resorce.json();
            setdatafromApiUsingUseState(reciveData);
        } catch (error) {
            console.error("Error Fetching Data:", error.message);
        }
    }

    // Remove a name from the list
    async function removenamelist(itemId) {
        try {
            const response = await fetch(`https://678fcf3549875e5a1a93731f.mockapi.io/TodoAPI/todolistAPI/${itemId}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error("API Invalid");
            }
            const newArr = datafromApiUsingUseState.filter((apiItem) => apiItem.id !== itemId);
            setdatafromApiUsingUseState(newArr);
        } catch (error) {
            console.error("Error:", error.message);
        }
    }

    // Add a new to-do to the list
    async function addDataApi() {
        if (!inputValue.trim()) {
            console.error("Input value is empty");
            return; // Exit if input is empty
        }
        if (!inputAge.trim()) {
            console.error("InputAge value is empty");
            return; // Exit if input is empty
        }
        try {
            const response = await fetch('https://678fcf3549875e5a1a93731f.mockapi.io/TodoAPI/todolistAPI', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: inputValue, age: inputAge }),
            });
            if (!response.ok) {
                throw new Error("Failed to add ToDo");
            }
            const newToDo = await response.json();
            setdatafromApiUsingUseState([...datafromApiUsingUseState, newToDo]); // Append the new item
            setInputValue(""); // Clear input field
            setInputAge(""); // Clear input field
        } catch (error) {
            console.error("Error adding ToDo:", error.message);
        }
    }
    //update using PUT
    async function addDataApiUpdate(editingId) {
        if (!inputValue.trim() || !inputAge.trim()) {
            console.error("edit problem");
            return;

        }
        try {
            const requestMethod = {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: inputValue })
            }
            const response = await fetch(`https://678fcf3549875e5a1a93731f.mockapi.io/TodoAPI/todolistAPI/${editingId}`, requestMethod)
            //console.log("response", response);
            if (!response.ok) {
                throw new Error("Unable to edit");
            }
            const data = await response.json();//updated or edited data
            console.log("data", data)
            //code for relacing the existing data based on the id
            const newarr = datafromApiUsingUseState.map((item) => {
                return item.id === editingId ? data : item
            })
            setdatafromApiUsingUseState(newarr)
            setEditingId(null);
            setInputAge('')
            setInputValue('')




        }
        catch (error) {
            console.error(error.message);
        }

    }


    function addDataApiCancel() {
        setInputValue("")
        setInputAge("")
        setEditingId("")

    }
    useEffect(() => {
        fetchfunction();
    }, []);
    const inputref = useRef(null)
    // const inputref2 = useRef(null)


    return (
        <div>
            <h1>ToDo List</h1>
            <label htmlFor="Add">Name</label>
            <input
                type="text"
                id="Add"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                ref={inputref}
            />
            <br />
            <label htmlFor="age">Age</label>
            <input
                type="text"
                id="age"
                value={inputAge}
                onChange={(e) => setInputAge(e.target.value)}

            />
            {
                editingId ? (
                    <button onClick={() => {
                        addDataApiUpdate(editingId);
                        inputref.current.focus();
                    }
                    }>Update</button>
                ) : (
                    <button onClick={() => {
                        addDataApi();
                        inputref.current.focus();
                    }
                    }>
                        Add</button>
                )
            }

            {"\t"}
            {editingId && <button onClick={addDataApiCancel}>{"x"}</button>}


            <ul>
                {datafromApiUsingUseState.map((item) => (
                    <li key={item.id}>
                        {item.name}
                        <button onClick={() => removenamelist(item.id)}>Delete</button>
                        <button onClick={() => {
                            setInputValue(item.name);
                            setInputAge(item.age);
                            setEditingId(item.id);
                            inputref.current.focus()
                        }}>Edit</button>
                    </li>

                ))}

            </ul>    
            {/* <button onClick={() => inputref2.current.focus()} >Enter</button>
            <input type="text" name="" ref={inputref2} id="" /> */}
        </div >
    );
}

export default MokTest;

// import { useState } from "react";

// function App() {
//   const [employeDetails, setEmployeDetails] = useState([]);
//   const [error, setError] = useState(null);

//   async function startFunction() {
//     try {
//       const apiresponse = await fetch("http://localhost:3000/posts");
//       console.log(apiresponse);

//       if (!apiresponse.ok) {
//         console.log("Not a valid response");
//         return;
//       } else {
//         const data = await apiresponse.json();
//         setEmployeDetails(data);
//         console.log(data[1]);
//       }
//     } catch (error) {
//       console.log("Invalid data", error);
//       setError(error);
//     }
//   }

//   return (
//     <>
//       <h1>Hello</h1>
//       <button onClick={startFunction}>Submit</button>

//       {error && <div>Error: {error.message}</div>}
//       <ul> {employeDetails.map((employeDetails, index) => {
//         return (

//           <li key={index}>
//             <h4>Hello {employeDetails.name}, Your book name is {employeDetails.bookname}.</h4>
//           </li>
//         );
//       })}</ul>
//     </>
//   );
// }

// export default App;






import { useState, useEffect } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [newAuthor, setNewAuthor] = useState("");
  const [newBookname, setNewBookname] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editAuthor, setEditAuthor] = useState("");
  const [editBookname, setEditBookname] = useState("");
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [error, setError] = useState(null);

  // Fetch posts data from the API
  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("http://localhost:3000/posts");
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        setError("Failed to fetch posts.");
        console.error(error);
      }
    }
    fetchPosts();
  }, []);

  // Add a new post
  const addPost = () => {
    if (newAuthor && newBookname) {
      const newPost = {
        id: posts.length + 1, // Simulate unique ID
        author: newAuthor,
        bookname: newBookname,
      };
      setPosts([...posts, newPost]);
      setNewAuthor("");
      setNewBookname("");
    }
  };

  // Edit a task
  const editTask = (index) => {
    setEditIndex(index);
    setEditAuthor(posts[index].author);
    setEditBookname(posts[index].bookname);
  };

  const saveEdit = () => {
    const updatedPosts = posts.map((post, index) =>
      index === editIndex
        ? { ...post, author: editAuthor, bookname: editBookname }
        : post
    );
    setPosts(updatedPosts);
    setEditIndex(null); // Close editing mode
  };

  // Delete a post by ID
  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  // Handle checkbox selection for delete
  const handleCheckboxChange = (index) => {
    if (selectedTasks.includes(index)) {
      setSelectedTasks(selectedTasks.filter((i) => i !== index)); // Deselect task
    } else {
      setSelectedTasks([...selectedTasks, index]); // Select task
    }
  };

  // Delete selected posts
  const deleteSelectedTasks = () => {
    setPosts(posts.filter((_, index) => !selectedTasks.includes(index)));
    setSelectedTasks([]); // Clear selected tasks after deletion
  };

  // Delete all posts
  const deleteAllTasks = () => {
    setPosts([]); // Clear all tasks
  };

  return (
    <>
      <h1>Author and Book List</h1>

      {/* Add New Post */}
      <div>
        <input
          type="text"
          value={newAuthor}
          onChange={(e) => setNewAuthor(e.target.value)}
          placeholder="Author"
        />
        <input
          type="text"
          value={newBookname}
          onChange={(e) => setNewBookname(e.target.value)}
          placeholder="Book Name"
        />
        <button onClick={addPost}>Add Post</button>
      </div>

      {/* Edit Mode */}
      {editIndex !== null && (
        <div>
          <input
            type="text"
            value={editAuthor}
            onChange={(e) => setEditAuthor(e.target.value)}
            placeholder="Edit Author"
          />
          <input
            type="text"
            value={editBookname}
            onChange={(e) => setEditBookname(e.target.value)}
            placeholder="Edit Book Name"
          />
          <button onClick={saveEdit}>Save Edit</button>
        </div>
      )}

      {/* Error handling */}
      {error && <div style={{ color: "red" }}>{error}</div>}

      {/* Task List */}
      <ul>
        {posts.map((post, index) => (
          <li key={post.id}>
            <input
              type="checkbox"
              checked={selectedTasks.includes(index)}
              onChange={() => handleCheckboxChange(index)}
            />
            <strong>{post.author}</strong>: {post.bookname}
            <button onClick={() => editTask(index)}>Edit</button>
            <button onClick={() => deletePost(post.id)}>Delete</button>
          </li>
        ))}
      </ul>

      {/* Delete Selected Tasks Button */}
      {selectedTasks.length > 0 && (
        <button onClick={deleteSelectedTasks}>Delete Selected Tasks</button>
      )}

      {/* Delete All Tasks Button */}
      <button onClick={deleteAllTasks}>Delete All Tasks</button>
    </>
  );
}

export default App;

import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import { createTodo, deleteTodo, getTodo } from "./services/allApi";

const Todo = () => {
  const [inputValue, setInputValue] = useState("");
  const [todoData, setTodoData] = useState([]);
  useEffect(() => {
    loadTodo();
  }, []);
  const addClick = async () => {
    let reqBody = {
      todo: inputValue,
    };
    let apiResponse = await createTodo(reqBody);
    console.log(apiResponse);
    if (apiResponse.status == 201) {
          loadTodo();
    } else {
      alert("Failure");
    }
  };

  const loadTodo = async () => {
    let apiResponse = await getTodo();
    console.log(apiResponse);
    if (apiResponse.status == 200) {
      setTodoData(apiResponse.data);
    } else {
      alert("Api didnt Fetched");
    }
  };
  const deleteButton = async (id) => {
    let apiResponse = await deleteTodo(id)
    console.log(apiResponse)
     if (apiResponse.status == 200) {
          loadTodo();
    } else {
      alert("Failure");
    }
  }
  return (
    <>
      <div>
        <h1 className="text-center text-light">Todo</h1>
        <div className="d-flex justify-content-center align-items-center flex-column">
          <input
            type="text"
            style={{
              width: "700px",
              border: "1px solid black",
              borderRadius: "10px",
              height: "50px",
            }}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter Your Todo"
          />
          <button className="btn btn-warning mt-3" onClick={addClick}>
            Add
          </button>

          <div className="mt-4" style={{ width: "70%" }}>
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>#</th>
                  <th colSpan={2}>Todo</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {todoData.length > 0 ? (
                   <>
                   {
                    todoData.map((each,index) => (
                       <tr key={index}>
                    <td>{index+1}</td>
                    <td colSpan={2}>{each.todo}</td>
                    <td>
                      <button className="btn btn-danger" onClick={() => deleteButton(each.id)}>
                        <i class="ri-close-line"></i>
                      </button>
                      <button className="btn btn-success ms-3">
                        <i class="ri-pencil-line"></i>
                      </button>
                    </td>
                  </tr>
                    ))
                   }
                   </>
                ) : (
                <h1 className="noData">No data Found</h1>
                )}
              </tbody>
            </Table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Todo;

//store all api used in the project  mailnly used in any case a change ocuur inapi we change it in here instead of chm=naging in each every page

import axios from "axios"
import axiosConfig from "./axiosConfig"

export const createTodo = async(reqBody) => {
    return await axiosConfig('post','http://localhost:3000/todo',reqBody)
}

export const getTodo = async () => {
    return await axiosConfig('get','http://localhost:3000/todo','')
}
export const deleteTodo = async(id) => {
    return await axiosConfig('delete',`http://localhost:3000/todo/${id}`,{})
}
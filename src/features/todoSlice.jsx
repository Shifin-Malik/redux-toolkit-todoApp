import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push({ id: Date.now(), text: action.payload, complete: false });
    },
    deleteTodo: (state, action) => {
        return state.filter(todo => todo.id !== action.payload)
    },
    completeTodo : (state, action) => {
        const todo = state.find(todo => todo.id === action.payload)
        todo.complete = !todo.complete
    },
    editTodo : (state,action) => {
        const {id, newText} = action.payload
        const todo = state.find(todo => todo.id === id)
        if(todo){
            todo.text = newText
        }
    },
    clearTodos: () => {
      return [];
    },
  },
});

export const { addTodo, clearTodos, deleteTodo, completeTodo, editTodo } = todoSlice.actions;
export const todoReducer = todoSlice.reducer;

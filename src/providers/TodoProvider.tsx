import React, { createContext, useCallback, useEffect, useState } from 'react'
import { Todo } from '../models/todo'
import getTodos from '../api/getTodos'
import updateTodo from '../api/updateTodo'
import deleteTodo from '../api/deleteTodo'
import createTodo from '../api/createTodo'

interface TodoContextProps {
    todos: Todo[]
    mutateTodo: (todo: Todo) => void
    deleteItem: (todo: Todo) => void
    createItem: (todo: Todo) => void
}

const TodoContext = createContext<TodoContextProps>({
    todos: [],
    mutateTodo: () => {},
    deleteItem: () => {},
    createItem: () => {},
})

function TodoProvider({ children }: React.PropsWithChildren) {
    const [todos, setTodos] = useState<Todo[]>([])

    const fetchTodos = useCallback(() => {
        try {
            const data = getTodos()
            setTodos(data)
            return
        } catch (e) {
            console.error('Error fetching todos - ', e)
        }
    }, [])

    const mutateTodo = useCallback(
        (todo: Todo) => {
            try {
                updateTodo(todo)
                fetchTodos()
            } catch (e) {
                console.error('Error update todo - ', e)
            }
        },
        [fetchTodos]
    )

    const deleteItem = useCallback(
        (todo: Todo) => {
            try {
                deleteTodo(todo)
                fetchTodos()
            } catch (e) {
                console.error('Error deleting todo - ', e)
            }
        },
        [fetchTodos]
    )

    const createItem = useCallback(
        (todo: Todo) => {
            try {
                createTodo(todo)
                fetchTodos()
            } catch (e) {
                console.error('Error creating todo - ', e)
            }
        },
        [fetchTodos]
    )

    useEffect(() => {
        fetchTodos()
    }, [fetchTodos])

    return (
        <TodoContext.Provider
            value={{ todos, mutateTodo, deleteItem, createItem }}
        >
            {children}
        </TodoContext.Provider>
    )
}

export { TodoProvider, TodoContext }

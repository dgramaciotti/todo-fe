import { Todo } from '../models/todo'

const createTodo = (todo: Todo) => {
    try {
        if (!localStorage.getItem('todos')) {
            localStorage.setItem('todos', '[]')
        }
        const items: Todo[] = JSON.parse(localStorage.getItem('todos')!)
        items.push(todo)
        localStorage.setItem('todos', JSON.stringify(items))
        return todo
    } catch (e) {
        console.error('Error saving todo to local storage: ', e)
    }
}

export default createTodo

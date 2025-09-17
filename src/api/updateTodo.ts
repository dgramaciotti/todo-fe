import { Todo } from '../models/todo'

const updateTodo = (todo: Todo) => {
    try {
        if (!localStorage.getItem('todos')) {
            localStorage.setItem('todos', '[]')
        }
        let items: Todo[] = JSON.parse(localStorage.getItem('todos')!)
        items = items.map((item) =>
            item.id === todo.id ? { ...item, ...todo } : item
        )
        localStorage.setItem('todos', JSON.stringify(items))
        return todo
    } catch (e) {
        console.error('Error deleting todo from local storage: ', e)
    }
}

export default updateTodo

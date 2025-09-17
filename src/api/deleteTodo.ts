import { Todo } from '../models/todo'

const deleteTodo = (todo: Todo) => {
    try {
        if (!localStorage.getItem('todos')) {
            localStorage.setItem('todos', '[]')
        }
        let items: Todo[] = JSON.parse(localStorage.getItem('todos')!)
        items = items.filter((t) => t.id !== todo.id)
        localStorage.setItem('todos', JSON.stringify(items))
        return todo
    } catch (e) {
        console.error('Error deleting todo from local storage: ', e)
    }
}

export default deleteTodo

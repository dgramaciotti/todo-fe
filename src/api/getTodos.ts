import { Todo } from '../models/todo'

const getTodos = () => {
    try {
        if (!localStorage.getItem('todos')) {
            localStorage.setItem('todos', '[]')
        }
        const items: Todo[] = JSON.parse(localStorage.getItem('todos')!)
        const withParsedDate = items.map((item) => ({
            ...item,
            created_at: new Date(item.created_at),
            completed_at: item.completed_at
                ? new Date(item.completed_at)
                : null,
        }))
        return withParsedDate
    } catch (e) {
        console.error('Error fetching todos from local storage: ', e)
        throw e
    }
}

export default getTodos

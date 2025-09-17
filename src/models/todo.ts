interface Todo {
    id: string
    name: string
    completed: boolean
    created_at: Date
    completed_at: Date | null
}

export { Todo }

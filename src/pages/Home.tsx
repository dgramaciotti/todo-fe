import { Box, Typography } from '@mui/material'
import AddTodo from '../components/todo/AddTodo'
import TodoComponent from '../components/todo/Todo'
import useTodos from '../hooks/useTodos'

function Home() {
    const { todos } = useTodos()
    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '2rem',
                }}
            >
                <Typography fontWeight="bold" variant="h4">
                    Todo list
                </Typography>
                <AddTodo />
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {todos
                    ?.sort((a, b) => {
                        if (a.completed !== b.completed) {
                            return a.completed ? 1 : -1
                        }
                        return b.created_at.getTime() - a.created_at.getTime()
                    })
                    .map((todo) => <TodoComponent key={todo.id} todo={todo} />)}
            </Box>
        </>
    )
}
export default Home

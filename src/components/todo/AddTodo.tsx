import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
} from '@mui/material'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import generateUuid from '../../utils/generateUuid'
import useTodos from '../../hooks/useTodos'

interface TodoFormValues {
    name: string
}

function AddTodo() {
    const { createItem } = useTodos()
    const { register, handleSubmit, formState } = useForm<TodoFormValues>()
    const [open, setOpen] = useState(false)
    const onSubmit = () => {
        setOpen(true)
    }
    const modalSubmit = (values: TodoFormValues) => {
        const id = generateUuid()
        const completed = false
        const createdAt = new Date()
        const completedAt = null
        createItem({
            id,
            name: values.name,
            completed,
            created_at: createdAt,
            completed_at: completedAt,
        })
        setOpen(false)
    }
    return (
        <Box>
            <Button
                onClick={onSubmit}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                }}
            >
                <AddCircleOutlineIcon />
                Add Todo
            </Button>
            <Dialog
                component="form"
                onSubmit={handleSubmit(modalSubmit)}
                onClose={() => setOpen(false)}
                open={open}
            >
                <DialogTitle>New todo</DialogTitle>
                <DialogContent>
                    <TextField
                        data-testid="add-todo"
                        sx={{ marginTop: '1rem' }}
                        label="Task name"
                        placeholder="Grab groceries"
                        autoFocus
                        error={!!formState.errors.name}
                        helperText={formState.errors.name?.message}
                        type="text"
                        {...register('name', { required: true })}
                    />
                </DialogContent>
                <DialogActions>
                    <Button
                        data-testid="create-button"
                        disabled={!formState.isValid}
                        type="submit"
                    >
                        Create
                    </Button>
                    <Button onClick={() => setOpen(false)} variant="text">
                        Cancel
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default AddTodo

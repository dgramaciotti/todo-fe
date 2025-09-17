import { Box, Button, Checkbox, TextField, Typography } from '@mui/material'
import { Todo } from '../../models/todo'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import useTodos from '../../hooks/useTodos'

interface TodoComponentProps {
    todo: Todo
}

interface TodoFormValues {
    name: string
    completed: boolean
}

function TodoComponent({ todo }: TodoComponentProps) {
    const { deleteItem, mutateTodo } = useTodos()
    const { register, handleSubmit, control, getValues, formState } =
        useForm<TodoFormValues>({
            mode: 'onChange',
            defaultValues: {
                name: todo.name,
                completed: todo.completed,
            },
        })
    const [isEditing, setIsEditing] = useState(false)
    const onSubmit = (formValues: TodoFormValues) => {
        if (formValues.name.trim().length === 0) {
            return
        }
        mutateTodo({
            ...todo,
            name: formValues.name,
            completed: formValues.completed,
        })
    }
    const onDelete = () => {
        deleteItem(todo)
    }
    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                border: 'solid 1px #e3e3e3',
                borderRadius: '5px',
                padding: '5px',
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 'fit-content',
                }}
            >
                <Controller
                    name="completed"
                    control={control}
                    render={({ field }) => (
                        <Checkbox
                            {...field}
                            checked={field.value}
                            onChange={(e) => {
                                field.onChange(e.target.checked)
                                handleSubmit(onSubmit)()
                            }}
                        />
                    )}
                />
                {isEditing ? (
                    <TextField
                        label="Task"
                        placeholder="Task text"
                        type="text"
                        error={!!formState.errors.name}
                        helperText={formState.errors.name?.message}
                        autoFocus
                        {...register('name', {
                            validate: (value) =>
                                !value || value.trim().length === 0
                                    ? 'Task cannot be empty'
                                    : true,
                            onBlur: () => {
                                if (formState.errors.name) return
                                setIsEditing(false)
                                handleSubmit(onSubmit)()
                            },
                        })}
                    />
                ) : (
                    <Typography
                        sx={{
                            textDecoration: getValues('completed')
                                ? 'line-through'
                                : 'none',
                        }}
                        onClick={() => setIsEditing(true)}
                        variant="body1"
                    >
                        {getValues('name')}
                    </Typography>
                )}
            </Box>
            <Button onClick={onDelete}>
                Delete
                <DeleteOutlineIcon />
            </Button>
        </Box>
    )
}

export default TodoComponent

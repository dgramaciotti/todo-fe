/* eslint-disable @typescript-eslint/no-explicit-any */
import { act, render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ReactNode } from 'react'
import AppTheme from '../providers/ThemeProvider'
import { expect } from 'vitest'
import { TodoProvider } from '../providers/TodoProvider'

export const renderWithProviders = (children: ReactNode) => {
    return render(
        <AppTheme>
            <TodoProvider>{children}</TodoProvider>
        </AppTheme>
    )
}

export const clickAndExpect = async (
    buttonText: string,
    elementText: string
) => {
    await act(async () => {
        const button = await screen.getByRole('button', {
            name: new RegExp(buttonText, 'i'),
        })
        fireEvent.click(button)
    })
    await waitFor(async () => {
        const heading = await screen.findByText(elementText)
        expect(heading).toBeInTheDocument()
    })
}

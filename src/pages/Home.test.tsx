import { describe, expect, it } from 'vitest'
import { clickAndExpect, renderWithProviders } from '../test/testUtils'
import Home from './Home'
import { act, fireEvent, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'

describe('<Home />', () => {
    describe('rendering', () => {
        it('renders', async () => {
            renderWithProviders(<Home />)
        })
    })
    describe('interaction', () => {
        it('user can create a TODO', async () => {
            renderWithProviders(<Home />)
            await clickAndExpect('Add todo', 'Create')
            const input = (await screen.findByTestId('add-todo')).querySelector(
                'input'
            )
            await userEvent.type(input!, 'some new todo')
            await clickAndExpect('Create', 'some new todo')
        })
        it('User can delete after creating a TODO', async () => {
            renderWithProviders(<Home />)
            await clickAndExpect('Add todo', 'Create')
            const input = (await screen.findByTestId('add-todo')).querySelector(
                'input'
            )
            await userEvent.type(input!, 'a todo to delete')
            await clickAndExpect('Create', 'a todo to delete')
            await act(async () => {
                const button = await screen.findByText('Delete')
                fireEvent.click(button)
            })
            await waitFor(async () => {
                const heading = await screen.queryByText('a todo to delete')
                expect(heading).not.toBeInTheDocument()
            })
        })
        it('User can complete and change TODO text', async () => {
            const { container } = renderWithProviders(<Home />)
            await clickAndExpect('Add todo', 'Create')
            const input = (await screen.findByTestId('add-todo')).querySelector(
                'input'
            )
            await userEvent.type(input!, 'an editable todo')
            await clickAndExpect('Create', 'an editable todo')
            const checkbox = container.querySelector('input[name="completed"]')!
            await userEvent.click(checkbox)
            const text = await screen.findByText('an editable todo')
            await userEvent.click(text)
            const homeInput = await screen.findByLabelText('Task')
            await userEvent.clear(homeInput)
            await userEvent.type(homeInput, 'a new edited text')
            await userEvent.click(document.body)
            await waitFor(async () => {
                const heading = await screen.findByText('a new edited text')
                expect(heading).toBeInTheDocument()
            })
        })
    })
})

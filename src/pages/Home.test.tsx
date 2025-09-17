import { describe, it } from 'vitest'
import { renderWithProviders } from '../test/testUtils'
import Home from './Home'

describe('<Home />', () => {
    describe('rendering', () => {
        it('renders', async () => {
            renderWithProviders(<Home />)
        })
    })
})

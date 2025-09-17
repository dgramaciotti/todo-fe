import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { beforeEach } from 'vitest'

beforeEach(() => {
    // eslint-disable-next-line no-undef
    localStorage.clear()
    cleanup()
})

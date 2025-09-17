import { Box, Container } from '@mui/material'
import React from 'react'
import Header from '../components/Header'

function InternalLayout({ children }: React.PropsWithChildren) {
    return (
        <Box>
            <Header />
            <Container>{children}</Container>
        </Box>
    )
}

export default InternalLayout

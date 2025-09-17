import { createTheme, ThemeProvider } from '@mui/material/styles'

const theme = createTheme({})

export default function AppTheme({ children }: React.PropsWithChildren) {
    return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}

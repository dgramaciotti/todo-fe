/* eslint-disable @typescript-eslint/no-explicit-any */
import { act, render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ReactNode } from 'react'
import AppTheme from '../providers/ThemeProvider'
import { expect } from 'vitest'

export const renderWithProviders = (children: ReactNode) => {
    return render(
        <AppTheme>
            {children}
        </AppTheme>
    )
}

export const clickAndExpect = async (
    buttonText: string,
    elementText: string
) => {
    await act(async () => {
        const button = await screen.findByText(buttonText)
        fireEvent.click(button)
    })
    await waitFor(async () => {
        const heading = await screen.findByText(elementText)
        expect(heading).toBeInTheDocument()
    })
}

export class MockedMqtt {
    callback: any
    on(type: string, callback: any) {
        if (type === 'message') {
            console.log('test message callback', callback.toString())
            this.callback = callback
        }
        return this
    }
    connected = true
    subscribeAsync(topic: string, options: Record<string, string>) {
        console.log('subscribe call', topic, options)
        return
    }
    publishAsync(topic: string, message: string, options: any) {
        console.log('test publishing message')
        // Faking some delay, and calling back - as if the client received the message from the device
        // Usually, publish is one action. Then another client will send a message. Here its done at the same function
        // for test simplicity
        setTimeout(() => {
            const newTopic = topic.replace('inbound', 'outbound')
            this.callback(newTopic, message, options)
        }, 300)
    }
    mockSendMessage(topic: string, message: string, options: any) {
        this.callback(topic, message, options)
    }
}

# TODO-FE

Simple app to show how a react SPA can be structured in a CRUD context, in this case the classic TODO app.
`localStorage` is used for the persistence layer.

## Run

1. nvm use
2. npm install
3. npm run dev
4. go to `http://localhost:5173/app`

## Tests

run `npm run test:dev` to run tests on watch mode. `npm run test` runs tests once. If you uncomment these lines on `vitest.config.js`, you can also run tests in a more robust browser env:

```javascript
// browser: {
//     enabled: true,
//     provider: 'playwright',
//     instances: [{ browser: 'chromium' }],
// },
```

## Project structure

This repo was based on this [template](https://github.com/dgramaciotti/react-vite-spa-template), which is a basic vite application, with no query or state provider.

The project follows a simple structure with a clear division between theming, control and API layers. Hooks and providers give the interaction and side effects, api calls external dependencies (in this case localStorage) and components join things together.

Interaction and state management is done with emphasis on reliability, as is the case with common web apps. Every state change call (updates, deletes, create) triggers a "refetch" of the elements, with no optimistic updates. Done for simplicity, with the idea that reliability and simplicity is key, and performance is dealt with when necessary.

## Improvements

- Testing error scenarios

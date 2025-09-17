# React-vite-spa-template

This repo is a template for quickly bootstraping new react apps using vite. Doens't include libs and providers for state (react query, redux, etc).

## Structure

- src/api

Contains persistence layer calls (such as external api calls).

- src/assets and /public

Application assets.

- src/components

Application components. Preference in this project for the /feature/{component1} syntax when components are exclusive to a feature.

- src/hooks

Application hooks.

- src/layout

Shared layout components. ex. internal page.

- src/models

Share interfaces.

- src/providers

Providers

- src/test

Test utilities

- src/utils

Shared code that doesnt fit anywhere else. Ex. converting string to number.

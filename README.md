# React + TypeScript + Vite

This project is a testimonial card application built using React, TypeScript, and Vite. It demonstrates a simple and responsive design for showcasing testimonials.

## Features

- **React**: A JavaScript library for building user interfaces.
- **TypeScript**: Adds static typing to JavaScript, improving code quality and developer experience.
- **Vite**: A fast build tool and development server.

## Project Structure

```
eslint.config.js
index.html
package.json
pnpm-lock.yaml
README.md
tsconfig.app.json
tsconfig.json
tsconfig.node.json
vite.config.ts
public/
    favicon.ico
    profile-thumbnail.png
src/
    App.css
    App.tsx
    index.css
    main.tsx
    components/
        TestimonialCard.tsx
```

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- pnpm (preferred package manager)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd testimonial-card
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## Building for Production

To build the application for production:
```bash
pnpm build
```
The output will be in the `dist` directory.

## Linting and Formatting

This project uses ESLint for linting and Prettier for code formatting. To run lint checks:
```bash
pnpm lint
```

## License

This project is licensed under the MIT License.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

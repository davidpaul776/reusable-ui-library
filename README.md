# Reusable UI Library

A modern, customizable React UI component library built with Tailwind CSS and Vite. This library provides a comprehensive set of accessible and responsive components for building beautiful web applications.

## 🚀 Features

- **10+ Ready-to-Use Components**: Button, Input, Card, Modal, Dropdown, Table, Pagination, Toast, Tabs, and SidebarLayout
- **Custom Hooks**: useToggle and usePagination for common UI patterns
- **Tailwind CSS**: Fully styled with Tailwind CSS for easy customization
- **TypeScript Ready**: Built with modern JavaScript and easy to convert to TypeScript
- **Accessible**: Components follow accessibility best practices
- **Responsive**: Mobile-first design approach

## 📦 Components

### Core Components
- **Button**: Multiple variants (primary, secondary, outline, ghost, danger) and sizes
- **Input**: Form input with label, error states, and helper text
- **Card**: Container component with header, content, and footer sections
- **Modal**: Accessible modal dialog with keyboard navigation
- **Dropdown**: Dropdown menu with customizable alignment
- **Table**: Flexible table component with header, body, and cell components
- **Pagination**: Page navigation component
- **Toast**: Notification toasts with auto-dismiss
- **Tabs**: Tabbed interface component
- **SidebarLayout**: Application layout with collapsible sidebar

### Custom Hooks
- **useToggle**: Boolean state management with helper functions
- **usePagination**: Complete pagination logic for data tables

### Utilities
- **cn**: Classname utility for combining Tailwind classes
- **debounce**: Function debouncing utility
- **generateId**: Unique ID generator

## 🛠️ Getting Started

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd reusable-ui-library
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000` to see the demo page.

## 📖 Usage

Import components from the library:

```jsx
import { Button, Card, Input } from './src/index';

function App() {
  return (
    <Card>
      <Input label="Email" type="email" />
      <Button variant="primary">Submit</Button>
    </Card>
  );
}
```

## 🎨 Customization

The library uses Tailwind CSS, making it easy to customize colors, spacing, and more. Edit `tailwind.config.js` to modify the theme:

```js
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom color palette
      },
    },
  },
}
```

## 📜 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this library in your projects!

## 🔗 Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite](https://vitejs.dev)

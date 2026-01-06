# Interactive Event Seating Map

A React + TypeScript application for rendering and interacting with an event seating map. Users can select up to 8 seats, view seat details, and have their selection persisted across page reloads.

## Features

- **Interactive Seat Selection**: Click or use keyboard navigation to select seats
- **Real-time Details**: View seat information (section, row, seat number, price, status) on click or focus
- **Selection Management**: Select up to 8 seats with live summary and subtotal calculation
- **Persistence**: Selections are saved to localStorage and restored on page reload
- **Accessibility**: Full keyboard navigation, ARIA labels, and focus management
- **Responsive Design**: Works on both desktop and mobile viewports
- **Performance**: Optimized for smooth rendering of large venues (~15,000 seats)

## Architecture Choices

### Technology Stack
- **Vite + React**: Chosen for fast development experience and excellent performance
- **TypeScript (strict mode)**: Ensures type safety and catches errors at compile time
- **SVG Rendering**: Used for the seating map to ensure crisp rendering at any scale and smooth performance

### Performance Optimizations
- **SVG-based rendering**: More efficient than Canvas for this use case, as it leverages browser's native rendering
- **Minimal re-renders**: Using React hooks (useCallback, useMemo) to prevent unnecessary component updates
- **Efficient data structures**: Using Sets for O(1) lookup of selected seats
- **Flat seat structure**: Pre-computing seat details to avoid nested loops during rendering

### State Management
- **Local component state**: Using React's useState and useEffect hooks for state management
- **localStorage persistence**: Simple, client-side persistence without external dependencies
- **Derived state**: Computing selected seat details from the selection set to maintain single source of truth

### Accessibility
- **ARIA labels**: All interactive elements have descriptive labels
- **Keyboard navigation**: Arrow keys for navigation, Enter/Space for selection
- **Focus management**: Clear focus indicators and logical tab order
- **Screen reader support**: Semantic HTML and proper role attributes

### Trade-offs
- **No external state management library**: For this scope, React's built-in state is sufficient. Redux/Zustand would add unnecessary complexity.
- **Simple localStorage**: No expiration or server sync. In production, would integrate with backend API.
- **Price tiers hardcoded**: In production, would fetch from API. Currently defined in `src/utils/priceTiers.ts`.
- **No virtualization**: For very large venues (15k+ seats), could implement virtual scrolling, but SVG rendering handles this well for most cases.

## Getting Started

### Prerequisites
- Node.js 18+ and pnpm installed

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
pnpm build
```

### Preview Production Build

```bash
pnpm preview
```

## Project Structure

```
src/
  components/
    Seat.tsx              # Individual seat component
    SeatDetails.tsx        # Seat information display
    SelectionSummary.tsx   # Selected seats summary and total
    SeatingMap.tsx         # Main seating map container
  utils/
    priceTiers.ts         # Price tier configuration
    storage.ts            # localStorage utilities
  types.ts                # TypeScript type definitions
  App.tsx                 # Main application component
  main.tsx                # Application entry point
  App.css                 # Application styles
  index.css               # Global styles
public/
  venue.json              # Venue data (sections, rows, seats)
```

## Testing

Currently, no automated tests are included. In a production environment, I would add:
- Unit tests for utility functions (price calculation, storage)
- Component tests for seat selection logic
- Integration tests for keyboard navigation
- E2E tests for the complete selection flow

To add testing, I would use:
- **Vitest** for unit/component tests
- **React Testing Library** for component testing
- **Playwright** or **Cypress** for E2E tests

## TODOs / Future Enhancements

- [ ] Add unit and integration tests
- [ ] Implement seat search/filter functionality
- [ ] Add zoom and pan controls for large venues
- [ ] Implement seat grouping (select adjacent seats)
- [ ] Add loading states and error boundaries
- [ ] Integrate with backend API for real-time seat availability
- [ ] Add seat recommendations based on preferences
- [ ] Implement checkout flow
- [ ] Add analytics tracking
- [ ] Support for multiple venue layouts
- [ ] Accessibility audit and improvements

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

This is a take-home assignment project.


// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders dockforge title', () => {
    render(<App />);
    const titleElement = screen.getByText(/dockforge/i);
    expect(titleElement).toBeInTheDocument();
});

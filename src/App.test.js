// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders wharfblock title', () => {
    render(<App />);
    const titleElement = screen.getByText(/wharfblock/i);
    expect(titleElement).toBeInTheDocument();
});

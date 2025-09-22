import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders the app component', () => {
  render(<App />);
  const linkElement = screen.getByText(/welcome to the app/i);
  expect(linkElement).toBeInTheDocument();
});

test('renders user authentication component', () => {
  render(<App />);
  const authElement = screen.getByText(/login/i);
  expect(authElement).toBeInTheDocument();
});
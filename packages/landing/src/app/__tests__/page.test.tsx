import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';

describe('HomePage', () => {
  it('renders the hero and calls to action', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Every subject is a game.',
      })
    ).toBeInTheDocument();
    for (const link of screen.getAllByRole('link', { name: 'Get the app' })) {
      expect(link).toHaveAttribute(
        'href',
        'https://github.com/hieudoanm/companion.duolingo.com'
      );
    }
  });

  it('renders features, steps and the open-source card', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', { name: 'What it does' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'How it works' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Open source, hackable' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Start learning in seconds.' })
    ).toBeInTheDocument();
  });
});

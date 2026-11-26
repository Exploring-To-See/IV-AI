import { render, screen } from '@testing-library/react-native';

import { Text } from './Text';

describe('Text', () => {
  it('renders its children', async () => {
    await render(<Text>Kolkata Open</Text>);
    expect(screen.getByText('Kolkata Open')).toBeTruthy();
  });

  it('marks headings for assistive technology', async () => {
    await render(
      <Text variant="display-xl" heading={1}>
        Tournaments
      </Text>,
    );
    const heading = screen.getByRole('heading', { name: 'Tournaments' });
    expect(heading.props['aria-level']).toBe(1);
  });

  it('passes native Text props through', async () => {
    await render(
      <Text testID="score" numberOfLines={1} tone="muted">
        11-9
      </Text>,
    );
    expect(screen.getByTestId('score').props.numberOfLines).toBe(1);
  });
});

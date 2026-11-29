import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { DestinationCard } from './DestinationCard';
import { destinosMock } from '../../mocks/data';

describe('Componente DestinationCard', () => {
  test('muestra los datos del destino, sus actividades y el enlace al detalle', () => {
    const tokio = destinosMock[0];

    render(
      <MemoryRouter>
        <DestinationCard destino={tokio} />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Tokio' })).toBeInTheDocument();
    expect(screen.getByText('Japón')).toBeInTheDocument();
    expect(screen.getByText('Cruce de Shibuya')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Tokio, Japón' })).toHaveAttribute(
      'src',
      tokio.imagen
    );
    expect(
      screen.getByRole('link', { name: 'Ver vuelos y hoteles' })
    ).toHaveAttribute('href', '/destinos/tokio');
  });
});

import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { http, HttpResponse } from 'msw';
import { server } from '../test/setup';
import { REST_DESTINOS_ENDPOINT } from '../graphql/endpoint';
import { Destinos } from './Destinos';

describe('Página Destinos (API REST + filtros)', () => {
  test('carga los destinos desde REST y permite filtrar por texto y región', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Destinos />
      </MemoryRouter>
    );

    // Estado de carga inicial
    expect(
      screen.getByText('Cargando destinos desde API REST...')
    ).toBeInTheDocument();

    // Espera a que MSW responda los destinos
    expect(
      await screen.findByRole('heading', { name: 'Tokio' }, { timeout: 4000 })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'París' })).toBeInTheDocument();

    // Filtrado por región (Europa -> París y Roma)
    await user.click(screen.getByRole('button', { name: 'Europa' }));
    expect(screen.getByRole('heading', { name: 'París' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Roma' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Tokio' })).not.toBeInTheDocument();

    // Volver a Todas y filtrar por actividad popular
    await user.click(screen.getByRole('button', { name: 'Todas' }));
    const inputBusqueda = screen.getByPlaceholderText(
      /buscar por destino, país o actividad/i
    );
    await user.type(inputBusqueda, 'Machu Picchu');

    expect(screen.getByRole('heading', { name: 'Cusco' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'París' })).not.toBeInTheDocument();

    // Búsqueda sin resultados
    await user.clear(inputBusqueda);
    await user.type(inputBusqueda, 'Marte');
    expect(
      screen.getByText('No encontramos destinos que coincidan con tu búsqueda.')
    ).toBeInTheDocument();
  });

  test('muestra un mensaje de error cuando falla la carga de destinos', async () => {
    server.use(
      http.get(REST_DESTINOS_ENDPOINT, () =>
        HttpResponse.json({ error: 'Fallo' }, { status: 500 })
      )
    );

    render(
      <MemoryRouter>
        <Destinos />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole('heading', { name: 'Ocurrió un problema' }, { timeout: 4000 })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Error al obtener los destinos \(HTTP 500\)/i)
    ).toBeInTheDocument();
  });
});

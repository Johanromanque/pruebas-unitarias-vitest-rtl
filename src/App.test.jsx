import { beforeEach, describe, expect, test } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApolloProvider } from '@apollo/client/react';
import { crearApolloClientPrueba } from './test/renderWithProviders';
import App from './App';

describe('Flujo de integración completo (App)', () => {
  beforeEach(() => {
    window.location.hash = '#/';
  });

  test('navega desde Inicio al catálogo REST y luego al detalle GraphQL de un destino', async () => {
    const user = userEvent.setup();
    const client = crearApolloClientPrueba();

    render(
      <ApolloProvider client={client}>
        <App />
      </ApolloProvider>
    );

    // 1. Portada de Inicio
    expect(
      screen.getByRole('heading', {
        name: /explora destinos increíbles y arma tu viaje a medida/i,
      })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('link', { name: 'Explorar destinos disponibles' })
    );

    // 2. Carga del catálogo desde REST
    const tituloTokio = await screen.findByRole(
      'heading',
      { name: 'Tokio' },
      { timeout: 4000 }
    );
    const tarjetaTokio = tituloTokio.closest('article');

    await user.click(
      within(tarjetaTokio).getByRole('link', { name: 'Ver vuelos y hoteles' })
    );

    // 3. Consulta GraphQL en la vista de detalle
    expect(
      await screen.findByRole(
        'heading',
        { name: 'Vuelos disponibles' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    expect(screen.getByText('LATAM + JAL')).toBeInTheDocument();
    expect(screen.getByText('Shinjuku Granbell Hotel')).toBeInTheDocument();
  });

  test('renderiza la página 404 para rutas inexistentes', () => {
    window.location.hash = '#/ruta-que-no-existe';
    const client = crearApolloClientPrueba();

    render(
      <ApolloProvider client={client}>
        <App />
      </ApolloProvider>
    );

    expect(
      screen.queryByRole('heading', {
        name: /explora destinos increíbles/i,
      })
    ).not.toBeInTheDocument();
    expect(screen.getByRole('main')).not.toBeEmptyDOMElement();
  });
});

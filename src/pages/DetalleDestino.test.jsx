import { describe, expect, test } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router';
import { renderWithProviders } from '../test/renderWithProviders';
import { DetalleDestino } from './DetalleDestino';

function renderDetalle(destinoId) {
  return renderWithProviders(
    <Routes>
      <Route path="/destinos/:destinoId" element={<DetalleDestino />} />
    </Routes>,
    { initialEntries: [`/destinos/${destinoId}`] }
  );
}

describe('Página DetalleDestino (GraphQL + planificador de viaje)', () => {
  test('consulta vuelos y hoteles vía GraphQL, filtra disponibles y calcula el total del viaje', async () => {
    const user = userEvent.setup();
    renderDetalle('tokio');

    // Estado de carga inicial
    expect(
      screen.getByText('Consultando vuelos y hoteles vía GraphQL...')
    ).toBeInTheDocument();

    // Verifica que cargaron los datos del destino desde GraphQL
    expect(
      await screen.findByRole('heading', { name: 'Tokio' }, { timeout: 4000 })
    ).toBeInTheDocument();
    expect(screen.getByText('LATAM + JAL')).toBeInTheDocument();
    expect(screen.getByText('Air Canada')).toBeInTheDocument();
    expect(screen.getByText('Shinjuku Granbell Hotel')).toBeInTheDocument();

    // Inicialmente no aparece el banner de resumen
    expect(
      screen.queryByText('Resumen de tu plan de viaje')
    ).not.toBeInTheDocument();

    // Activa el filtro "Mostrar solo opciones disponibles" -> oculta Air Canada (cupos: 0)
    await user.click(
      screen.getByLabelText('Mostrar solo opciones disponibles')
    );
    expect(screen.queryByText('Air Canada')).not.toBeInTheDocument();
    expect(screen.getByText('LATAM + JAL')).toBeInTheDocument();

    // Selecciona el vuelo LATAM + JAL ($1.450)
    const tarjetaVuelo = screen.getByText('LATAM + JAL').closest('article');
    await user.click(within(tarjetaVuelo).getByRole('button'));

    // Selecciona Shinjuku Granbell Hotel ($165 x 9 noches = $1.485)
    const tarjetaHotel = screen
      .getByText('Shinjuku Granbell Hotel')
      .closest('article');
    await user.click(
      within(tarjetaHotel).getByRole('button', { name: 'Elegir hotel' })
    );

    // Verifica el resumen del plan y el total estimado ($1.450 + $1.485 = $2.935)
    const resumen = screen.getByRole('complementary');
    expect(within(resumen).getByText('Resumen de tu plan de viaje')).toBeInTheDocument();
    expect(within(resumen).getByText(/LATAM \+ JAL/)).toBeInTheDocument();
    expect(within(resumen).getByText(/Shinjuku Granbell Hotel/)).toBeInTheDocument();
    expect(within(resumen).getByText(/2\.935/)).toBeInTheDocument();

    // Limpia el plan y comprueba que el banner desaparece
    await user.click(within(resumen).getByRole('button', { name: 'Limpiar' }));
    expect(
      screen.queryByText('Resumen de tu plan de viaje')
    ).not.toBeInTheDocument();
  });

  test('muestra un mensaje de error cuando GraphQL recibe un destino inexistente', async () => {
    renderDetalle('atlantida');

    expect(
      await screen.findByRole(
        'heading',
        { name: 'Destino no encontrado' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /No se encontraron vuelos ni hoteles para el destino "atlantida"/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Volver a destinos' })
    ).toHaveAttribute('href', '/destinos');
  });
});

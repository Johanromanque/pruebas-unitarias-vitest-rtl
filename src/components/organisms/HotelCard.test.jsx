import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HotelCard } from './HotelCard';
import { opcionesPorDestinoMock } from '../../mocks/data';

describe('Componente HotelCard', () => {
  const hotelDisponible = opcionesPorDestinoMock.paris.hoteles[0];
  const hotelNoDisponible = opcionesPorDestinoMock.paris.hoteles[1];

  test('permite seleccionar un hotel disponible y dispara el callback onSeleccionar', async () => {
    const user = userEvent.setup();
    const onSeleccionar = vi.fn();

    render(
      <HotelCard
        hotel={hotelDisponible}
        seleccionado={false}
        onSeleccionar={onSeleccionar}
      />
    );

    expect(screen.getByText('Hôtel Le Marais Boutique')).toBeInTheDocument();
    expect(screen.getByText('5 hab. disponibles')).toBeInTheDocument();

    const boton = screen.getByRole('button', { name: 'Elegir hotel' });
    await user.click(boton);

    expect(onSeleccionar).toHaveBeenCalledTimes(1);
    expect(onSeleccionar).toHaveBeenCalledWith(hotelDisponible);
  });

  test('muestra el estado seleccionado cuando la prop seleccionado es true', () => {
    render(
      <HotelCard
        hotel={hotelDisponible}
        seleccionado={true}
        onSeleccionar={vi.fn()}
      />
    );

    expect(
      screen.getByRole('button', { name: 'Hotel seleccionado' })
    ).toBeInTheDocument();
  });

  test('deshabilita el botón cuando el hotel no tiene disponibilidad', () => {
    render(
      <HotelCard
        hotel={hotelNoDisponible}
        seleccionado={false}
        onSeleccionar={vi.fn()}
      />
    );

    expect(screen.getByText('Sin disponibilidad')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'No disponible' })).toBeDisabled();
  });
});

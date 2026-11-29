import { describe, expect, test } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from '../test/setup';
import { REST_DESTINOS_ENDPOINT } from '../graphql/endpoint';
import { obtenerDestinos } from './destinosService';

describe('Servicio REST de destinos (destinosService)', () => {
  test('obtiene el listado de destinos desde el endpoint REST mockeado', async () => {
    const destinos = await obtenerDestinos();

    expect(destinos).toHaveLength(6);
    expect(destinos[0]).toMatchObject({
      id: 'tokio',
      nombre: 'Tokio',
      pais: 'Japón',
    });
  });

  test('lanza un error descriptivo cuando la API REST responde con error HTTP', async () => {
    server.use(
      http.get(REST_DESTINOS_ENDPOINT, () =>
        HttpResponse.json({ message: 'Error interno' }, { status: 500 })
      )
    );

    await expect(obtenerDestinos()).rejects.toThrow(
      'Error al obtener los destinos (HTTP 500)'
    );
  });
});

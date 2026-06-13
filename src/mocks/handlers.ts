import { http, HttpResponse, delay } from 'msw';
import { MOCK_APPS_RESPONSE, getMockGraph } from './data';

// Track whether errors should be simulated — controlled via a special endpoint
let simulateError = false;

export const handlers = [
  // Toggle error simulation
  http.post('/api/toggle-error', () => {
    simulateError = !simulateError;
    return HttpResponse.json({ simulateError });
  }),

  // GET /api/apps → list all apps
  http.get('/api/apps', async () => {
    await delay(600);
    if (simulateError) {
      return new HttpResponse(JSON.stringify({ message: 'Internal Server Error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return HttpResponse.json(MOCK_APPS_RESPONSE);
  }),

  // GET /api/apps/:appId/graph → get graph for a specific app
  http.get('/api/apps/:appId/graph', async ({ params }) => {
    await delay(800);
    if (simulateError) {
      return new HttpResponse(JSON.stringify({ message: 'Failed to load graph data' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    const appId = params['appId'];
    if (typeof appId !== 'string') {
      return new HttpResponse(null, { status: 400 });
    }
    const graph = getMockGraph(appId);
    return HttpResponse.json(graph);
  }),
];

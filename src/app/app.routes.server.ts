import { RenderMode, ServerRoute } from '@angular/ssr';
export const serverRoutes: ServerRoute[] = [
  // metto per due rotte seguenti per evitare errori in NG BUILD
  {
    path: 'users',
    renderMode: RenderMode.Server
  },
  {
    path: 'users/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'users/:id/show',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];

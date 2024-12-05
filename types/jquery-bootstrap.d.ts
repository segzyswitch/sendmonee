// types/jquery-bootstrap.d.ts
import 'jquery';

declare global {
  interface JQuery {
    modal(options?: string | object): JQuery;
  }
}

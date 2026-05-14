import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateLoader } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { shareReplay, catchError } from 'rxjs/operators';

@Injectable()
export class CachedHttpTranslationLoader implements TranslateLoader {
  private cache: Record<string, Observable<any>> = {};

  constructor(private http: HttpClient) {}

  getTranslation(lang: string): Observable<any> {
    if (!this.cache[lang]) {
      this.cache[lang] = this.http
        .get(`/assets/i18n/${lang}.json`)
        .pipe(
          shareReplay(1), // mantiene una única respuesta en caché
          catchError(() => of({})) // evita que un error rompa la app
        );
    }
    return this.cache[lang];
  }
}

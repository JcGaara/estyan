import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { ClearSessionComponent } from './clear-session.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('ClearSessionComponent', () => {
    let component: ClearSessionComponent;
    let fixture: ComponentFixture<ClearSessionComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
    declarations: [ClearSessionComponent],
    imports: [],
    providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
})
            .compileComponents();

        fixture = TestBed.createComponent(ClearSessionComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});

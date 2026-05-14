import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthB2CErrorTecComponent } from './auth-b2-c-error-tec.component';

describe('AuthB2CErrorTecComponent', () => {
    let component: AuthB2CErrorTecComponent;
    let fixture: ComponentFixture<AuthB2CErrorTecComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AuthB2CErrorTecComponent]
        })
            .compileComponents();

        fixture = TestBed.createComponent(AuthB2CErrorTecComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});

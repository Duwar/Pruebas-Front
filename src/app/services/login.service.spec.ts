import { TestBed } from '@angular/core/testing';
import { LoginService } from './login.service';
// configurar el cliente HTTP
import { provideHttpClient } from "@angular/common/http";
// herramientas para SIMULAR las solicitudes HTTP
import { provideHttpClientTesting, HttpTestingController } from "@angular/common/http/testing";


//Definir el grupo de pruebas
describe('Pruebas de el servicio de Login', () => {

    // definir nuestros mock -> simuladores
    // La configuración inicial
    let httpmock: HttpTestingController;
    let service: LoginService;
    const credencialMock = {
        email: 'test@test.com',
        password: '123'
    };
    const tokenMock = 'abc123token';

    beforeEach(() => {
        // La configuración inicial del entrono de pruebas
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                LoginService
            ]
        });

        httpmock = TestBed.inject(HttpTestingController);
        service = TestBed.inject(LoginService);

    });

    // 2. definir los casos de prueba

    // Caso 1. Simular la petición POST para iniciar sesión
    it('Caso 1. Simular la petición POST para iniciar sesión...', () => {

        const apiUrl = "http://localhost:9000/iniciarSesion";
        const responseMock = { "mensaje": "Inicio de sesión exitoso" };

        service.login(credencialMock.email, credencialMock.password).subscribe(
            response => {
                expect(response).toEqual(responseMock);
            });

        // Simular la petición a un back
        const req = httpmock.expectOne(apiUrl); // esa simulación se esperaba que sea igual a la URL
        expect(req.request.method).toBe('POST');
        req.flush(responseMock); // responder con el mock
    });

    it('Caso 2. Obtener el token...', () => {
        localStorage.setItem('token', tokenMock);
        expect(service.getToken()).toBe(tokenMock); // me debe traer el mismo token que se guarda en el localStorage
    });

    it('Caso 3. verificar si esta logeado o no...', () => {
        localStorage.setItem('token', tokenMock);
        expect(service.isLoggedIn()).toBeTrue();  // me debe retornar true si hay token

    });

    it('Caso 4. verificar si se cierra sesión...', () => {
        localStorage.setItem('token', tokenMock);
        service.logout();
        expect(localStorage.getItem('token')).toBeNull(); //me debe retornar null ya que se cerró sesión

    });

});
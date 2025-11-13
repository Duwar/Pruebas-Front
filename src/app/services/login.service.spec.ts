import { TestBed } from '@angular/core/testing';
import { LoginService } from './login.service';
// configurar el cliente HTTP
import { provideHttpClient } from "@angular/common/http";
// herramientas para SIMULAR las solicitudes HTTP
import { provideHttpClientTesting, HttpTestingController } from "@angular/common/http/testing";
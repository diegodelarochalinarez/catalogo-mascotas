# Catálogo de Mascotas
Este proyecto es una aplicación web CRUD de mascotas

## Funcionlidades

- Autenticación con JWT
- Agregar, Editar, Eliminar, Listar Mascotas.
- Consulta de mascotas por: nombre, enfermedad o fecha de Ingreso
- Validación de inputs
- Borrado lógico
  
## Tecnologías Utilizadas
- Backend: Spring Boot 4.
- Frontend: Angular 21.
- PostgreSQL
- Docker

## Ejecución
El proyecto está configurado para desplegarse de manera automática utilizando Docker Compose, lo que gestiona las dependencias entre la base de datos, el backend y el frontend.

1. Clonar el repositorio.
2. Ejecutar el comando de despliegue en la raíz del proyecto:

```bash
docker-compose up --build
```
## Acceso

Frontend: http://localhost:4200.  <br>
Backend: http://localhost:8080.

## Modelo Mascota

```json
{
    "id": 2,
    "nombre": "Rocky",
    "nombreDueno": "diego"
    "edad": 3,
    "enfermedad": "moquillo",
    "fechaIngreso": "2026-03-16T00:00:00.000Z",
    "eliminado": false,
}
```

### Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | /api/v1/auth/registro | Registrar nuevo usuario |
| GET | /api/v1/auth/login | Iniciar sesion |
| GET | /api/v1/mascotas | Lista todas las mascotas no eliminadas |
| GET | /api/v1/mascotas/busqueda | Lista las mascotas despues de aplicar un filtro |
| PUT | /api/v1/mascotas/{id} | Actualiza una mascota |
| DELETE | /api/v1//mascotas/{id} | Borrado logico de una mascota |

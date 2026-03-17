package com.diego.veterinariabackend.controller;

import com.diego.veterinariabackend.dto.ApiResponse;
import com.diego.veterinariabackend.model.Mascota;
import com.diego.veterinariabackend.services.MascotasService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1")
public class MascotasController {

    private final MascotasService mascotasService;

    public MascotasController(MascotasService mascotasService){
        this.mascotasService = mascotasService;
    }

    @GetMapping("/mascotas")
    public ResponseEntity<ApiResponse<List<Mascota>>> getAllMascotas() {
        List<Mascota> mascotas = mascotasService.getAllMascotas();
        ApiResponse<List<Mascota>> response = new ApiResponse<>("Exitoso", "Mascotas obtenidas correctamente", mascotas);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/mascotas/busqueda")
    public ResponseEntity<ApiResponse<List<Mascota>>> getAllMascotasByFilter(Mascota mascota) {
        List<Mascota> mascotas = mascotasService.getAllMascotasByFilter(mascota);
        ApiResponse<List<Mascota>> response = new ApiResponse<>("Exitoso", "Mascotas obtenidas correctamente", mascotas);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/mascotas")
    public ResponseEntity<ApiResponse<Mascota>> createMascota(@RequestBody Mascota mascota){
        ApiResponse<Mascota> response;
        try{
            String mensajeError = mascotasService.validarAtributos(mascota);
            if(!mensajeError.equals("correcto")){
                response = new ApiResponse<>("Error", mensajeError, null);
                return ResponseEntity.badRequest().body(response);
            }

            mascotasService.save(mascota);
            response = new ApiResponse<>("Exitoso", "Mascota agregada correctamente", mascota);
            return ResponseEntity.ok(response);
        }catch (Exception e){
            response = new ApiResponse<>("Error", "Error al agregar la mascota", null);
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @PutMapping("/mascotas/{id}")
    public ResponseEntity<ApiResponse<Mascota>> updateMascota(@PathVariable Long id, @RequestBody Mascota mascota){
        ApiResponse<Mascota> response;

        try{
            String mensajeError = mascotasService.validarAtributos(mascota);

            if(!mensajeError.equals("correcto")){
                response = new ApiResponse<>("Error", mensajeError, null);
                return ResponseEntity.badRequest().body(response);
            }

            Mascota mascotaActualizada = mascotasService.update(id, mascota);
            response = new ApiResponse<>("Exitoso", "Mascota actualizada correctamente", mascotaActualizada);

            return ResponseEntity.ok(response);
        }catch (Exception e){
            response = new ApiResponse<>("Error", "Error al actualizar la mascota" + e.getMessage(), null);
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @DeleteMapping("/mascotas/{id}")
    public ResponseEntity<Void> deleteMascota(@PathVariable Long id){
        try{
            mascotasService.delete(id);
            return ResponseEntity.noContent().build();
        }catch (Exception e){
            return ResponseEntity.internalServerError().build();
        }
    }
}

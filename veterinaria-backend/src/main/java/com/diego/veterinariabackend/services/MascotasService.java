package com.diego.veterinariabackend.services;


import com.diego.veterinariabackend.model.Mascota;
import java.util.List;

public interface MascotasService {
    List<Mascota> getAllMascotas();
    Mascota save(Mascota mascota);
    Mascota update(Long id, Mascota mascota);
    void delete(Long id);
    List<Mascota> getAllMascotasByFilter(Mascota mascota);
    String validarAtributos(Mascota mascota);
}

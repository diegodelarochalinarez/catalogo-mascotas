package com.diego.veterinariabackend.services.implementation;

import com.diego.veterinariabackend.dto.ApiResponse;
import com.diego.veterinariabackend.model.Mascota;
import com.diego.veterinariabackend.repository.MascotasRepository;
import com.diego.veterinariabackend.services.MascotasService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class MascotasServiceImp implements MascotasService {

    private static final Logger log = LoggerFactory.getLogger(MascotasServiceImp.class);
    private final MascotasRepository mascotasRepository;

    public MascotasServiceImp(MascotasRepository mascotasRepository) {
        this.mascotasRepository = mascotasRepository;
    }

    public List<Mascota> getAllMascotas() {
        return mascotasRepository.findByEliminado(false);
    }

    public Mascota save(Mascota mascota){
        return mascotasRepository.save(mascota);
    }

    @Transactional
    public Mascota update(Long id, Mascota mascota){
        Optional<Mascota> mascotaExistente = mascotasRepository.findByIdWithLock(id);
        if(mascotaExistente.isEmpty()){
            return null;
        }
        mascota.setId(id);
        return mascotasRepository.save(mascota);
    }

    public void delete(Long id){
        Mascota mascota = mascotasRepository.findById(id).orElseThrow();
        mascota.setEliminado(true);
        mascotasRepository.save(mascota);
    }

    public List<Mascota> getAllMascotasByFilter(Mascota mascota){
        return mascotasRepository.getAllMascotasByFilter(mascota);
    }

    public String validarAtributos(Mascota mascota){
        if(mascota.getEdad() < 0){
            return "La edad de la mascota no puede ser menor a 0";
        }
        if(mascota.getNombre().isEmpty() || mascota.getNombre().matches(".*[^a-zA-Z\\s].*")){
            log.error(mascota.getNombre());
            return "El nombre de la mascota no debe contener caracteres especiales";
        }
        if(mascota.getNombreDueno().isEmpty() || mascota.getNombreDueno().matches(".*[^a-zA-Z\\s].*")){
            return "El nombre del dueño no debe contener caracteres especiales";
        }
        if(mascota.getEnfermedad().isEmpty() || mascota.getEnfermedad().matches(".*[^a-zA-Z\\s].*")){
            return "La enfermedad no debe contener caracteres especiales";
        }
        if(mascota.getFechaIngreso() == null){
            return "La fecha de ingreso no puede estar vacia";
        }
        return "correcto";
    }
}

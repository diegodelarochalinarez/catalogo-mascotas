package com.diego.veterinariabackend.repository;

import com.diego.veterinariabackend.model.Mascota;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface MascotasRepository extends JpaRepository<Mascota, Long> {
    List<Mascota> findByEliminado(boolean eliminado);

    @Query("SELECT m FROM Mascota m WHERE" +
            "(:#{#mascota.nombre} IS NULL OR LOWER(m.nombre) LIKE LOWER(CONCAT('%', :#{#mascota.nombre}, '%'))) AND " +
            "(:#{#mascota.nombreDueno} IS NULL OR LOWER(m.nombreDueno) LIKE LOWER(CONCAT('%', :#{#mascota.nombreDueno}, '%'))) AND " +
            "(:#{#mascota.enfermedad} IS NULL OR LOWER(m.enfermedad) LIKE LOWER(CONCAT('%', :#{#mascota.enfermedad}, '%'))) AND " +
            "(:#{#mascota.edad} = 0 OR m.edad = :#{#mascota.edad}) AND " +
            "(:#{#mascota.fechaIngreso} IS NULL OR m.fechaIngreso = :#{#mascota.fechaIngreso})")
    List<Mascota>getAllMascotasByFilter(Mascota mascota);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT m FROM Mascota m WHERE m.id = :id")
    Optional<Mascota> findByIdWithLock(Long id);
}

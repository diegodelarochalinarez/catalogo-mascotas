package com.diego.veterinariabackend.repository;

import com.diego.veterinariabackend.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsuariosRepository extends JpaRepository<Usuario, Long> {
    Usuario findByUsuario(String usuario);
    boolean existsByUsuario(String usuario);
}


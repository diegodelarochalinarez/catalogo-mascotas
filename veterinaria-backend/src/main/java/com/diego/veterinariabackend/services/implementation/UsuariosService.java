package com.diego.veterinariabackend.services.implementation;

import com.diego.veterinariabackend.model.Usuario;
import com.diego.veterinariabackend.repository.UsuariosRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
public class UsuariosService implements UserDetailsService {

    private PasswordEncoder encoder;
    private UsuariosRepository usuariosRepository;

    @Autowired
    public UsuariosService(UsuariosRepository usuariosRepository, PasswordEncoder encoder) {
        this.usuariosRepository = usuariosRepository;
        this.encoder = encoder;
    }


    @Override
    public UserDetails loadUserByUsername(String usuario) throws UsernameNotFoundException {
        Usuario user = usuariosRepository.findByUsuario(usuario);
        if (user == null) {
            throw new UsernameNotFoundException("No se encontró ningún usuario registrado con: " + usuario);
        }

        return new org.springframework.security.core.userdetails.User(
                user.getUsuario(),
                user.getContrasena(),
                Collections.emptyList()
        );
    }

    public String registrarUsuario(Usuario usuario){
        if (usuariosRepository.existsByUsuario(usuario.getUsuario())) {
            return "Error usuario existente!";
        }

        final Usuario nuevoUsuario = new Usuario(
                null,
                usuario.getUsuario(),
                encoder.encode(usuario.getContrasena())
        );

        usuariosRepository.save(nuevoUsuario);
        return "Usuario registrado exitosamente";
    }
}
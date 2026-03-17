package com.diego.veterinariabackend.dto;


public class ApiResponse<T> {
    private String estatus, mensaje;
    private T contenido;

    public ApiResponse(String estatus, String mensaje, T contenido) {
        this.estatus = estatus;
        this.mensaje = mensaje;
        this.contenido = contenido;
    }

    public String getEstatus() {
        return estatus;
    }

    public void setEstatus(String estatus) {
        this.estatus = estatus;
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }

    public T getContenido() {
        return contenido;
    }

    public void setContenido(T contenido) {
        this.contenido = contenido;
    }
}

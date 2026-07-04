$(document).ready(function () {
    // 1. CARGAR USUARIOS DESDE LA BASE DE DATOS
    function cargarUsuarios() {
        $.ajax({
            url: 'http://localhost:3000/api/usuarios',
            method: 'GET',
            dataType: 'json',
            success: function (usuarios) {
                const selectUsuario = $('#selectUsuario');
                selectUsuario.empty();
                selectUsuario.append('<option value="">Seleccione un usuario responsable...</option>');
                
                usuarios.forEach(usuario => {
                    selectUsuario.append(`<option value="${usuario._id}">${usuario.Nombre}</option>`);
                });
            },
            error: function () {
                console.error("No se pudieron cargar los usuarios.");
            }
        });
    }

    cargarUsuarios();

    // =========================================================================
    // 2. VERIFICADORES DE FORMATO EN TIEMPO REAL (Evento 'input' y 'change')
    // =========================================================================
    
    // Función auxiliar para cambiar clases visuales
    function marcarEstado($elemento, esValido) {
        if (esValido) {
            $elemento.addClass('correcto').removeClass('alerta');
        } else {
            $elemento.addClass('alerta').removeClass('correcto');
        }
    }

    // Validar Combobox de Usuario (Cambia al seleccionar)
    $('#selectUsuario').on('change', function () {
        marcarEstado($(this), $(this).val() !== "");
    });

    // Validar Nombre del Proyecto (Obligatorio, mínimo 3 caracteres)
    $('#inputNombre').on('input', function () {
        const valor = $(this).val().trim();
        marcarEstado($(this), valor.length >= 3);
    });

    // Validar Fecha de Inicio (Obligatoria)
    $('#inputFechaInicio').on('change', function () {
        marcarEstado($(this), $(this).val() !== "");
    });

    // Validar Presupuesto (Solo números enteros positivos mayores a cero)
    $('#inputPresupuesto').on('input', function () {
        const valor = $(this).val().trim();
        const esNumeroValido = /^\d+$/.test(valor) && parseInt(valor) > 0;
        marcarEstado($(this), esNumeroValido);
    });

    // Validar Porcentaje de Avance (Número entre 0 y 100)
    $('#inputAvance').on('input', function () {
        const valor = $(this).val().trim();
        const numero = parseInt(valor);
        const esAvanceValido = /^\d+$/.test(valor) && numero >= 0 && numero <= 100;
        marcarEstado($(this), esAvanceValido);
    });

    // =========================================================================
    // 3. EVENTO DE ENVÍO (VALIDACIÓN FINAL ANTES DE GUARDAR)
    // =========================================================================
    $('#btnEnviar').on('click', function (e) {
        e.preventDefault();

        // Forzar la ejecución de las validaciones en todos los campos obligatorios
        $('#inputNombre').trigger('input');
        $('#selectUsuario').trigger('change');
        $('#inputFechaInicio').trigger('change');
        $('#inputPresupuesto').trigger('input');
        $('#inputAvance').trigger('input');

        // Verificar si quedó algún elemento con la clase '.alerta' o campos vacíos clave
        if ($('.alerta').length > 0 || $('#selectUsuario').val() === "" || $('#inputNombre').val().trim() === "" || !$('#inputFechaInicio').val()) {
            alert("Por favor, corrige los campos marcados en rojo antes de enviar.");
            return;
        }

        // Si pasa los formatos, estructurar el JSON para MongoDB
        const datosProyecto = {
            usuario: $('#selectUsuario option:selected').text(),
            nombre: $('#inputNombre').val().trim(),
            descripcion: $('#inputDescripcion').val().trim(),
            fechaInicio: $('#inputFechaInicio').val(),
            fechaFin: $('#inputFechaFin').val() || null,
            estado: $('#selectEstado').val(),
            presupuesto: parseFloat($('#inputPresupuesto').val()) || 0,
            prioridad: $('#selectPrioridad').val(),
            categoria: $('#inputCategoria').val().trim(),
            avance: parseInt($('#inputAvance').val()) || 0
        };

        // Enviar por AJAX al Backend
        $.ajax({
            url: 'http://localhost:3000/api/proyectos',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(datosProyecto),
            success: function (response) {
                alert("¡Proyecto guardado exitosamente en MongoDB!");
                window.location.href = 'datos.html';
            },
            error: function (xhr) {
                alert("Hubo un error al guardar el proyecto.");
                console.error(xhr.responseText);
            }
        });
    });
});
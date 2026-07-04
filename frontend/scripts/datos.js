$(document).ready(function () {
    
    function obtenerProyectos() {
        $.ajax({
            url: 'http://localhost:3000/api/proyectos',
            method: 'GET',
            dataType: 'json',
            success: function (proyectos) {
                const tbody = $('#tbodyProyectos');
                tbody.empty(); // Limpiar el indicador de carga

                if (proyectos.length === 0) {
                    tbody.append(`
                        <tr>
                            <td colspan="10" class="text-center text-warning fw-bold py-4">
                                No se encontraron proyectos registrados en la base de datos NoSQL.
                            </td>
                        </tr>
                    `);
                    return;
                }

                // Iterar y renderizar cada uno de los proyectos (10 columnas requeridas)
                proyectos.forEach(proyecto => {
                    const fInicio = proyecto.fechaInicio ? proyecto.fechaInicio.split('T')[0] : 'N/A';
                    const fFin = proyecto.fechaFin ? proyecto.fechaFin.split('T')[0] : 'Sin definir';
                    
                    // Manejo del color del badge según el estado del proyecto
                    let badgeColor = 'bg-secondary';
                    if (proyecto.estado === 'En Progreso') badgeColor = 'bg-info text-dark';
                    if (proyecto.estado === 'Completado') badgeColor = 'bg-success';
                    if (proyecto.estado === 'Cancelado') badgeColor = 'bg-danger';

                    // Si el backend populó el objeto usuario, extraemos su Nombre. Si no, mostramos el ID
                    const responsable = proyecto.usuario || 'No asignado';

                    tbody.append(`
                        <tr>
                            <td><strong>${responsable}</strong></td>
                            <td class="text-primary font-weight-bold">${proyecto.nombre}</td>
                            <td><small>${proyecto.descripcion || '—'}</small></td>
                            <td>${fInicio}</td>
                            <td>${fFin}</td>
                            <td><span class="badge ${badgeColor}">${proyecto.estado}</span></td>
                            <td>$${Number(proyecto.presupuesto).toLocaleString('es-CL')}</td>
                            <td><span class="badge bg-light text-dark border">${proyecto.prioridad}</span></td>
                            <td>${proyecto.categoria || 'General'}</td>
                            <td style="width: 120px;">
                                <div class="progress" style="height: 18px; border-radius: 4px;">
                                    <div class="progress-bar bg-success" role="progressbar" 
                                         style="width: ${proyecto.avance}%" 
                                         aria-valuenow="${proyecto.avance}" aria-valuemin="0" aria-valuemax="100">
                                         ${proyecto.avance}%
                                    </div>
                                </div>
                            </td>
                        </tr>
                    `);
                });
            },
            error: function (xhr, status, error) {
                console.error("Error al consultar proyectos:", error);
                $('#tbodyProyectos').html(`
                    <tr>
                        <td colspan="10" class="text-center text-danger fw-bold py-4">
                            Error crítico al conectar con el servidor backend.
                        </td>
                    </tr>
                `);
            }
        });
    }

    // Ejecutar la carga inmediatamente al abrir la vista
    obtenerProyectos();
});
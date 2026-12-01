$(document).ready(function () {

    // ==========================================
    // CONFIGURACIÓN INICIAL
    // ==========================================

    // Selector de elemento HTML
    $("section").attr("data-seccion", "seccion-principal");

    // Selector de clase
    $(".servicio").addClass("tarjeta-activa");

    // Selector de ID
    $("#inicio").css("border-bottom", "4px solid #ffc107");

    // Selector de atributo
    $("[data-servicio]").attr("title", "Servicio informativo");

    // Selector pseudo-clase
    $(".servicio:first").addClass("destacado");

    // Selector de elementos visibles
    $("input:visible").first().css("border-left", "4px solid #198754");

    // Configuración del plugin Lightbox2
    lightbox.option({
        resizeDuration: 300,
        wrapAround: true,
        albumLabel: "Imagen %1 de %2"
    });

    actualizarContador();


    // ==========================================
    // FUNCIÓN PARA ACTUALIZAR EL CONTADOR
    // ==========================================

    function actualizarContador() {

        let total = $(".servicio-contenedor").length;
        let visibles = $(".servicio-contenedor:visible").length;

        $("#contadorServicios").text(
            "Servicios registrados: " + total +
            " | Servicios visibles: " + visibles
        );
    }


    // ==========================================
    // BOTÓN DE BIENVENIDA
    // ==========================================

    $("#botonBienvenida").on("click", function () {

        $("#mensajeServicios")
            .html("<strong>¡Gracias por visitar nuestro proyecto!</strong> Aquí puedes conocer los servicios de ejemplo.")
            .fadeIn(500)
            .delay(2500)
            .fadeOut(500);

        $("html, body").animate({
            scrollTop: $("#servicios").offset().top
        }, 700);

    });


    // ==========================================
    // MOSTRAR Y OCULTAR SERVICIOS
    // ==========================================

    $("#botonServicios").on("click", function () {

        $("#listaServicios").slideToggle(600);

        // Uso de toggleClass()
        $(this).toggleClass("btn-dark");

        actualizarContador();

    });


    // ==========================================
    // BUSCADOR DE SERVICIOS
    // ==========================================

    $("#buscador").on("keyup", function () {

        let busqueda = $(this).val().toLowerCase();

        // Selector de atributo
        $("[data-servicio]").each(function () {

            let categoria = $(this).attr("data-servicio").toLowerCase();

            let nombre = $(this).find("h3").text().toLowerCase();

            let descripcion = $(this).find("p").text().toLowerCase();

            if (
                nombre.includes(busqueda) ||
                descripcion.includes(busqueda) ||
                categoria.includes(busqueda)
            ) {
                $(this).fadeIn(250);
            } else {
                $(this).fadeOut(250);
            }

        });

        actualizarContador();

    });


    // ==========================================
    // AGREGAR SERVICIO DINÁMICAMENTE
    // ==========================================

    function crearTarjetaServicio(nombre, descripcion, categoria) {

        // Crear un nuevo elemento con jQuery
        let nuevaTarjeta = $("<div>", {
            class: "col-md-4 mb-4 servicio-contenedor",
            "data-servicio": categoria
        });

        // Insertar contenido dentro del elemento
        nuevaTarjeta.html(`
            <div class="card servicio h-100 tarjeta-activa">
                <div class="card-body">
                    <h3 class="card-title"></h3>
                    <p class="card-text"></p>

                    <button class="btn btn-outline-success btn-sm boton-detalles">
                        Ver detalles
                    </button>

                    <button class="btn btn-outline-danger btn-sm boton-eliminar">
                        Eliminar
                    </button>
                </div>
            </div>
        `);

        nuevaTarjeta.find("h3").text(nombre);
        nuevaTarjeta.find("p").text(descripcion);

        return nuevaTarjeta;
    }


    $("#botonAgregar").on("click", function () {

        let nuevaTarjeta = crearTarjetaServicio(
            "Orientación comunitaria",
            "Información general sobre actividades y recursos comunitarios.",
            "orientacion"
        );

        // Agregar el elemento al DOM
        $("#listaServicios").append(nuevaTarjeta);

        nuevaTarjeta.hide().fadeIn(600);

        actualizarContador();

        $("#mensajeServicios")
            .text("Se agregó un nuevo servicio de ejemplo.")
            .fadeIn(300)
            .delay(1800)
            .fadeOut(300);

    });


    // ==========================================
    // CLONAR UNA TARJETA
    // ==========================================

    $("#botonClonar").on("click", function () {

        let primeraTarjeta = $(".servicio-contenedor:first");

        if (primeraTarjeta.length > 0) {

            // Clonar el elemento
            let copia = primeraTarjeta.clone();

            copia.find("h3").text("Copia de " + primeraTarjeta.find("h3").text());

            copia.find("p").text(
                "Esta tarjeta fue creada mediante el método clone() de jQuery."
            );

            copia.find(".servicio").removeClass("destacado");

            // Insertar la copia al final
            $("#listaServicios").append(copia);

            copia.hide().slideDown(500);

            actualizarContador();

        } else {

            alert("No hay servicios para clonar.");

        }

    });


    // ==========================================
    // INSERTAR AVISO ANTES Y DESPUÉS
    // ==========================================

    $("#botonAviso").on("click", function () {

        // Evitar duplicar el aviso
        if ($("#avisoDinamico").length > 0) {
            $("#avisoDinamico").remove();
        }

        let aviso = $("<div>", {
            id: "avisoDinamico",
            class: "aviso-dinamico"
        });

        aviso.text(
            "Aviso: este sitio es una demostración académica y no sustituye la atención profesional."
        );

        // Insertar antes de la lista de servicios
        $("#listaServicios").before(aviso);

        aviso.hide().slideDown(500);

    });


    // ==========================================
    // EVENTO CLICK: VER DETALLES
    // ==========================================

    // Delegación de eventos para elementos nuevos y existentes
    $(document).on("click", ".boton-detalles", function () {

        // Recorrer el DOM con parent() y find()
        let tarjeta = $(this).parent().parent();

        let nombre = tarjeta.find("h3").text();

        // Recorrer elementos relacionados con siblings()
        $(this).siblings(".boton-eliminar").toggleClass("btn-danger");

        tarjeta.toggleClass("destacado");

        $("#mensajeServicios")
            .text("Seleccionaste el servicio: " + nombre)
            .fadeIn(300)
            .delay(2000)
            .fadeOut(300);

    });


    // ==========================================
    // EVENTO CLICK: ELIMINAR SERVICIO
    // ==========================================

    $(document).on("click", ".boton-eliminar", function () {

        // Recorrer el DOM con closest()
        let tarjeta = $(this).closest(".servicio-contenedor");

        tarjeta.fadeOut(400, function () {

            // Eliminar el elemento del DOM
            $(this).remove();

            actualizarContador();

        });

    });


    // ==========================================
    // EVENTO HOVER
    // ==========================================

    $(document).on("mouseenter", ".servicio", function () {

        $(this).css("background-color", "#e8f5e9");

    });

    $(document).on("mouseleave", ".servicio", function () {

        $(this).css("background-color", "#ffffff");

    });


    // ==========================================
    // CONSULTAR HORARIOS
    // ==========================================

    $("#botonHorario").on("click", function () {

        $("#mensajeHorario")
            .text("Los horarios mostrados son únicamente ejemplos para este proyecto.")
            .slideDown(400);

    });


    // ==========================================
    // EVENTO CHANGE
    // ==========================================

    $("#motivo").on("change", function () {

        let seleccion = $(this).val();

        if (seleccion !== "") {

            $("#respuestaFormulario")
                .removeClass("alert-danger")
                .addClass("alert alert-info")
                .text("Seleccionaste el motivo: " + seleccion);

        } else {

            $("#respuestaFormulario").text("");

        }

    });


    // ==========================================
    // FORMULARIO DE CONTACTO
    // ==========================================

    $("#formularioContacto").on("submit", function (evento) {

        // Evitar que la página se recargue
        evento.preventDefault();

        let nombre = $("#nombre").val();
        let correo = $("#correo").val();
        let mensaje = $("#mensaje").val();

        if (
            nombre.trim() === "" ||
            correo.trim() === "" ||
            mensaje.trim() === ""
        ) {

            $("#respuestaFormulario")
                .removeClass("alert-success")
                .addClass("alert alert-danger")
                .text("Por favor, completa todos los campos.");

        } else {

            $("#respuestaFormulario")
                .removeClass("alert-danger")
                .addClass("alert alert-success")
                .html(
                    "<strong>¡Formulario completado!</strong><br>" +
                    "Gracias, " + $("<div>").text(nombre).html() +
                    ". Esta es una confirmación de prueba."
                );

            // Limpiar los campos
            $("#formularioContacto")[0].reset();

        }

    });


});
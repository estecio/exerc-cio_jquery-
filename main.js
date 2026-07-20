$(document).ready(function () {

    $("#form-tarefa").submit(function (evento) {

        evento.preventDefault();

        const tarefa = $("#nome-tarefa").val();

        if (tarefa.trim() !== "") {

            $("#lista-tarefas").append(`<li>${tarefa}</li>`);

            $("#nome-tarefa").val("");
        }

    });

    $("#lista-tarefas").on("click", "li", function () {

        $(this).toggleClass("concluida");

    });

});

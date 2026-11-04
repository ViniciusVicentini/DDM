export function criarTarefa(titulo, materia, tarefas) {

    const novaTarefa = {
        id: Date.now().toString(),
        titulo: titulo,
        materia: materia,
        concluida: false
    };

    return [...tarefas, novaTarefa];
}

export function atualizarTarefa(tarefas, id) {

    return tarefas.map((item) => {

        if (item.id === id) {
            return {
                ...item,
                concluida: !item.concluida
            };
        }

        return item;
    });
}
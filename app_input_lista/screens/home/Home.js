
import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    Alert
} from 'react-native';

import styles from './Estilo';
import { criarTarefa, atualizarTarefa } from './Funcoes';

export default function Home() {

    const [titulo, setTitulo] = useState('');
    const [materia, setMateria] = useState('');
    const [tarefas, setTarefas] = useState([]);

    function adicionar() {

        if (titulo.trim() === '' || materia.trim() === '') {
            Alert.alert('Atenção', 'Preencha os dois campos!');
            return;
        }

        setTarefas(criarTarefa(titulo, materia, tarefas));

        setTitulo('');
        setMateria('');
    }

    function concluir(id) {
        setTarefas(atualizarTarefa(tarefas, id));
    }

    const pendentes = tarefas.filter(
        (item) => !item.concluida
    ).length;

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>FOCUS.</Text>

            <Text style={styles.subtitulo}>
                Seu espaço de organização.
            </Text>

            <View style={styles.resumo}>
                <Text style={styles.textoResumo}>
                    Você tem {pendentes} tarefa(s) pendente(s).
                </Text>
            </View>

            <Text style={styles.label}>
                Nome da atividade
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Ex: Estudar matemática"
                value={titulo}
                onChangeText={setTitulo}
            />

            <Text style={styles.label}>
                Matéria
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Ex: Matemática"
                value={materia}
                onChangeText={setMateria}
            />

            <TouchableOpacity
                style={styles.botao}
                onPress={adicionar}
            >
                <Text style={styles.textoBotao}>
                    + Adicionar atividade
                </Text>
            </TouchableOpacity>

            <Text style={styles.tituloLista}>
                Minhas atividades
            </Text>

            <FlatList
                data={tarefas}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.lista}
                ListEmptyComponent={
                    <Text style={styles.vazio}>
                        Nenhuma atividade cadastrada ainda.
                    </Text>
                }
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.item}
                        onPress={() => concluir(item.id)}
                    >
                        <View style={styles.infoTarefa}>

                            <Text
                                style={[
                                    styles.nomeTarefa,
                                    item.concluida && styles.concluida
                                ]}
                            >
                                {item.titulo}
                            </Text>

                            <Text style={styles.materiaTarefa}>
                                {item.materia}
                            </Text>

                        </View>

                        <Text style={styles.status}>
                            {item.concluida ? 'Concluída' : 'Pendente'}
                        </Text>

                    </TouchableOpacity>
                )}
            />

        </View>
    );
}

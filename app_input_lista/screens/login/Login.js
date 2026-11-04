import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';

import styles from './Estilo';
import { verificarLogin } from './Funcoes';

export default function Login({ navigation }) {

    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');

    function fazerLogin() {
        if (verificarLogin(usuario, senha)) {
            navigation.navigate('Home');
        } else {
            Alert.alert(
                'Acesso negado',
                'Verifique seu usuário e senha.'
            );
        }
    }

    return (
        <View style={styles.container}>

            <View style={styles.card}>

                <Text style={styles.titulo}>FOCUS.</Text>

                <Text style={styles.subtitulo}>
                    Organize suas ideias.
                    Conquiste seus objetivos.
                </Text>

                <Text style={styles.label}>Usuário</Text>

                <TextInput
                    placeholder="Digite seu usuário"
                    style={styles.input}
                    value={usuario}
                    onChangeText={setUsuario}
                />

                <Text style={styles.label}>Senha</Text>

                <TextInput
                    placeholder="Digite sua senha"
                    style={styles.input}
                    secureTextEntry={true}
                    value={senha}
                    onChangeText={setSenha}
                />

                <TouchableOpacity
                    style={styles.botao}
                    onPress={fazerLogin}
                >
                    <Text style={styles.textoBotao}>
                        Entrar no Focus
                    </Text>
                </TouchableOpacity>

            </View>

        </View>
    );
}

import { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert
} from 'react-native';

import { doc, getDoc, updateDoc } from 'firebase/firestore';

import { auth, db } from '../fire_base/firebase';

export default function Editar({ navigation }) {
  const [nome, setNome] = useState('');
  const [carregando, setCarregando] = useState(true);

  // Busca o nome atual do usuário
  useEffect(() => {
    async function buscarDados() {
      try {
        const usuario = auth.currentUser;

        if (usuario) {
          const documento = await getDoc(
            doc(db, 'usuarios', usuario.uid)
          );

          if (documento.exists()) {
            setNome(documento.data().nome);
          }
        }
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar os dados.');
      } finally {
        setCarregando(false);
      }
    }

    buscarDados();
  }, []);

  // Salva o novo nome no Firestore
  async function salvar() {
    if (nome.trim() === '') {
      Alert.alert('Atenção', 'Digite seu nome.');
      return;
    }

    try {
      const usuario = auth.currentUser;

      if (usuario) {
        await updateDoc(
          doc(db, 'usuarios', usuario.uid),
          {
            nome: nome.trim()
          }
        );

        Alert.alert('Sucesso', 'Nome atualizado!');
        navigation.goBack();
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o nome.');
    }
  }

  if (carregando) {
    return (
      <View style={styles.container}>
        <Text>Carregando dados...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Editar perfil
      </Text>

      <Text style={styles.texto}>
        Altere seu nome abaixo:
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <Button
        title="Salvar alterações"
        onPress={salvar}
      />

      <View style={styles.botaoVoltar}>
        <Button
          title="Voltar"
          onPress={() => navigation.goBack()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#f5f5f5',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  texto: {
    fontSize: 16,
    marginBottom: 15,
  },

  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },

  botaoVoltar: {
    marginTop: 15,
  },
});

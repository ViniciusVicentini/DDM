
import { useEffect, useState } from 'react';

import {
  View,
  Text,
  Button,
  StyleSheet,
  Alert
} from 'react-native';

import { signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

import { auth, db } from '../fire_base/firebase';

export default function Home({ navigation }) {
  const [nome, setNome] = useState('');

  // Busca o nome do usuário no Firestore
  useEffect(() => {
    async function buscarNome() {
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
        console.log(error);
      }
    }

    buscarNome();
  }, []);

  // Faz o logout do usuário
  async function sair() {
    try {
      await signOut(auth);

      navigation.replace('Login');

    } catch (error) {
      Alert.alert(
        'Erro',
        'Não foi possível sair da conta.'
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Bem-vindo!
      </Text>

      <Text style={styles.nome}>
        {nome !== '' ? nome : 'Carregando nome...'}
      </Text>

      <Text style={styles.texto}>
        Você entrou no aplicativo com sucesso.
      </Text>

        <View style={styles.botao}>
         <Button
            title="Editar perfil"
            onPress={() => navigation.navigate('Editar')}
        />
        </View>

      <View style={styles.botao}>
        <Button
          title="Sair da conta"
          onPress={sair}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
    backgroundColor: '#f5f5f5',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  nome: {
    fontSize: 22,
    color: '#2463eb',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  texto: {
    fontSize: 16,
    textAlign: 'center',
  },

  botao: {
    marginTop: 25,
    width: 200,
  },
});

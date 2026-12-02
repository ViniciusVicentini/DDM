

import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet
} from 'react-native';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../fire_base/firebase';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagemErro, setMensagemErro] = useState('');

  async function entrar() {
    setMensagemErro('');

    // Verifica se os campos estão preenchidos
    if (!email || !senha) {
      setMensagemErro('Preencha o e-mail e a senha.');
      return;
    }

    try {
      // Faz o login usando o Firebase
      await signInWithEmailAndPassword(auth, email, senha);

      // Abre a tela Home após o login
      navigation.navigate('Home');

    } catch (error) {
      if (
        error.code === 'auth/invalid-credential' ||
        error.code === 'auth/wrong-password' ||
        error.code === 'auth/user-not-found'
      ) {
        setMensagemErro('E-mail ou senha incorretos.');

      } else if (error.code === 'auth/invalid-email') {
        setMensagemErro('Digite um e-mail válido.');

      } else {
        setMensagemErro('Não foi possível fazer o login.');
      }
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Tela de Login
      </Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      {mensagemErro !== '' && (
        <Text style={styles.erro}>
          {mensagemErro}
        </Text>
      )}

      <Button
        title="Entrar"
        onPress={entrar}
      />

      <View style={styles.botaoCadastro}>
        <Button
          title="Criar Conta"
          onPress={() => navigation.navigate('Cadastro')}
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
    marginBottom: 25,
  },

  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },

  erro: {
    color: '#d93025',
    textAlign: 'center',
    marginBottom: 15,
    fontSize: 14,
    fontWeight: 'bold',
  },

  botaoCadastro: {
    marginTop: 15,
  },
});

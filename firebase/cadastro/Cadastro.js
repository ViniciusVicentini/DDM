

import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  TouchableOpacity,
  Alert
} from 'react-native';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

import { auth, db } from '../fire_base/firebase';
import estilos from './estilo';

export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  // Guarda a mensagem de erro para mostrar na tela
  const [mensagemErro, setMensagemErro] = useState('');

  async function cadastrar() {
    // Limpa o aviso anterior
    setMensagemErro('');

    // Verifica se todos os campos foram preenchidos
    if (!nome || !email || !senha || !confirmarSenha) {
      setMensagemErro('Preencha todos os campos.');
      return;
    }

    // Verifica se as senhas são iguais
    if (senha !== confirmarSenha) {
      setMensagemErro('As senhas não são iguais.');
      return;
    }

    // Verifica se a senha tem pelo menos 6 caracteres
    if (senha.length < 6) {
      setMensagemErro('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }

    try {
      // Cria o usuário no Firebase Authentication
      const usuarioCriado =
        await createUserWithEmailAndPassword(auth, email, senha);

      const uid = usuarioCriado.user.uid;

      // Salva o nome e o e-mail no Firestore
      await setDoc(doc(db, 'usuarios', uid), {
        nome: nome,
        email: email
      });

      // Mostra mensagem de sucesso
      Alert.alert('Sucesso', 'Cadastro realizado!');

      // Vai para a tela de Login
      navigation.navigate('Login');

    } catch (error) {
      // Mostra o erro correspondente na tela
      if (error.code === 'auth/email-already-in-use') {
        setMensagemErro('Este e-mail já está cadastrado.');

      } else if (error.code === 'auth/invalid-email') {
        setMensagemErro('Digite um e-mail válido.');

      } else if (error.code === 'auth/weak-password') {
        setMensagemErro('A senha precisa ter pelo menos 6 caracteres.');

      } else {
        setMensagemErro('Não foi possível realizar o cadastro.');
      }
    }
  }

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>
        Criar uma conta
      </Text>

      <TextInput
        style={estilos.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={estilos.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={estilos.input}
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <TextInput
        style={estilos.input}
        placeholder="Confirmar senha"
        value={confirmarSenha}
        onChangeText={setConfirmarSenha}
        secureTextEntry
      />

      {/* Mostra o aviso de erro na tela */}
      {mensagemErro !== '' && (
        <Text
          style={{
            color: '#d93025',
            textAlign: 'center',
            marginBottom: 15,
            fontSize: 14,
            fontWeight: 'bold'
          }}
        >
          {mensagemErro}
        </Text>
      )}

      <Button
        title="Cadastrar"
        onPress={cadastrar}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={estilos.link}>
          Já possui uma conta? Entrar
        </Text>
      </TouchableOpacity>
    </View>
  );
}


import {useState}  from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

import { router } from 'expo-router'
import { Usuario } from '@/types/usuario';
import api from '@/api/api';

//Adicionar aqui os imports api e Usuario AQUI


export default function Cadastro() {
    const[nome, setNome] = useState('')
    const[email, setEmail] = useState('')
    const[senha, setSenha] = useState('')

    async function cadastrar() {
        if(
            nome.trim() === '' ||
            email.trim() === '' ||
            senha.trim() === ''
        ) {
            Alert.alert("Atenção", "Preencha todos os campos")
            return
        }
        const usuario: Usuario = {
            nome,
            email,
            senha
        }
        try {
            const response = await api.post('/usuario/cadastrar', usuario)

            Alert.alert('Resposta', response.data)
            if (response.data === 'Usuário cadastrado') {
                router.push('/')
            }
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível cadastrar o usuário')
            console.log(error)
        }
    }

    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>Criar Conta</Text>
            <Text style={styles.subtitulo}>
                Acessar o sistema
            </Text>

            <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            value={nome}
            onChangeText={setNome}
            />

            <TextInput
            style={styles.input}
            placeholder="Digite seu email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            />

            <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
            />
            <TouchableOpacity
            style={styles.botao}
            onPress={cadastrar}>
                <Text style={styles.textoBotao}>Cadastrar</Text>
            </TouchableOpacity>

            <TouchableOpacity
            style={styles.botaoSecundario}
            onPress={()=> router.push('/')}
            >
                <Text style={styles.textoBotaoSecundario}>
                    Já tenho conta
                </Text>
            </TouchableOpacity>
        </View>

        
    )
}

            const styles = StyleSheet.create({
            container: {
                flex: 1,
                padding: 24,
                justifyContent: "center",
                backgroundColor: 'f5f5f5'
            },
            titulo: {
                fontSize: 32,
                fontWeight: 'bold',
                textAlign: 'center',
                marginBottom: 8
            },
            subtitulo: {
                fontSize: 16,
                textAlign: 'center',
                marginBottom: 32,
                color: '#666'
            },
            input: {
                backgroundColor: '#fff',
                padding: 14,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#ddd'
            },
            botao: {
                backgroundColor: "#222",
                padding: 15,
                borderRadius: 8,
                marginTop: 8
            },
            textoBotao: {
                color: "#fff",
                textAlign: 'center',
                fontSize: 16,
                fontWeight: 'bold'
            },
            botaoSecundario: {
                marginTop: 16
            },
            textoBotaoSecundario: {
                textAlign: 'center',
                fontSize: 15,
                color: '#222',
                fontWeight: 'bold'
            }
        })
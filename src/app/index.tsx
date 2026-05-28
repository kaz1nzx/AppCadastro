import { useState } from  'react'
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native'

import { router } from 'expo-router'

import api from '@/api/api'
import type { Usuario } from '@/types/usuario'

export default function Login() {
    const [email, setEmail] = useState ('')
    const [senha, setSenha] = useState ('')

    async function entrar() {
        if (email.trim()=== '' || senha.trim()==='') {
            Alert.alert('Atenção', 'Preencha o email e a senha')
            return
        }
        const usuario: Usuario= {
            email: email,
            senha: senha
        }
        try {
            const response = await api.post('/usuario/login', usuario)

            Alert.alert('Resposta', response.data)
            if (response.data === 'Login realizado') {
                const responseUsuario = await api.get('/usuario/logado')

                router.push({
                    pathname: '/logado' as any,
                    params: {
                        nome: responseUsuario.data.nome,
                        email: responseUsuario.data.email
                    }
                })
            }

        } catch(error) {
            Alert.alert('Erro', 'Não foi possível conectar com o servidor')
            console.log(error)
        }
    }
    return(
        <View style = {styles.container}>

            <Text style={styles.titulo}>Bem-vindo</Text>
            <Text style={styles.subtitulo}>
                Faça login para continuar   
            </Text>
            <TextInput
            style={styles.input}
            placeholder="Digite seu e-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType='email-address'
            autoCapitalize='none'
            />

            <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
            />

            <TouchableOpacity style={styles.botao}
            onPress={entrar}
            >
                <Text style={styles.textoBotao}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity
            style={styles.botaoSecundario}
            onPress={() => router.push('/cadastro' as any)}
            >
                <Text style={styles.textoBotaoSecundario}>Criar conta</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
        backgroundColor: '#f5f5f5'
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
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#ddd'
    },
    botao: {
        backgroundColor: '#222',
        padding: 15,
        borderRadius: 8,
        marginTop: 8
    },
    textoBotao: {
        color: '#fff',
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
    color: '#333'
    
   }
})
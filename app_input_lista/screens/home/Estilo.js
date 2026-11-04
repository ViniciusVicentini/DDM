import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F1F4F8',
        padding: 25,
    },

    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#17243A',
        marginTop: 15,
    },

    subtitulo: {
        fontSize: 15,
        color: '#718096',
        marginBottom: 25,
    },

    resumo: {
        backgroundColor: '#17243A',
        padding: 18,
        borderRadius: 12,
        marginBottom: 25,
    },

    textoResumo: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },

    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#263D5B',
        marginBottom: 8,
    },

    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DCE3EC',
        borderRadius: 10,
        padding: 14,
        marginBottom: 18,
        fontSize: 15,
    },

    botao: {
        backgroundColor: '#17243A',
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 28,
    },

    textoBotao: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold',
    },

    tituloLista: {
        fontSize: 21,
        fontWeight: 'bold',
        color: '#17243A',
        marginBottom: 15,
    },

    lista: {
        paddingBottom: 25,
        flexGrow: 1,
    },

    item: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#DCE3EC',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    infoTarefa: {
        flex: 1,
    },

    nomeTarefa: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#17243A',
    },

    concluida: {
        textDecorationLine: 'line-through',
        color: '#8A96A8',
    },

    materiaTarefa: {
        fontSize: 13,
        color: '#718096',
        marginTop: 5,
    },

    status: {
        fontSize: 12,
        fontWeight: '600',
        color: '#557DA5',
        marginLeft: 10,
    },

    vazio: {
        color: '#8A96A8',
        textAlign: 'center',
        marginTop: 20,
        fontSize: 14,
    },

});

export default styles;
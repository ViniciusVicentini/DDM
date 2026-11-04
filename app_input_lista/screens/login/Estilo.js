import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F1F4F8',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    card: {
        width: '100%',
        maxWidth: 420,
        backgroundColor: '#FFFFFF',
        padding: 30,
        borderRadius: 18,
    },

    titulo: {
        fontSize: 38,
        fontWeight: 'bold',
        color: '#17243A',
        textAlign: 'center',
        marginBottom: 10,
    },

    subtitulo: {
        fontSize: 15,
        color: '#718096',
        textAlign: 'center',
        marginBottom: 35,
    },

    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#263D5B',
        marginBottom: 8,
    },

    input: {
        backgroundColor: '#F1F4F8',
        borderWidth: 1,
        borderColor: '#DCE3EC',
        borderRadius: 10,
        padding: 14,
        marginBottom: 22,
        fontSize: 15,
    },

    botao: {
        backgroundColor: '#17243A',
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },

    textoBotao: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },

});

export default styles;
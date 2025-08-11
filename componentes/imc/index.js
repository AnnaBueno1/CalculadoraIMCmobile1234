import { useState } from "react";
import { Text, View, StyleSheet, TouchableOpacity, TextInput } from "react-native";


export default function IMC() {
    const [peso, setPeso] = useState("");
    const [altura, setAltura] = useState("");
    const [resultado, setResultado] = useState("");
    const [classificacao, setClassificacao] = useState("");

    const calcularIMC = () => {
        let pesoformatado = parseFloat(peso);
        let alturaformatado = parseFloat(altura);

        if (isNaN(pesoformatado) || isNaN(alturaformatado)) {
            console.log("valores não numéricos");
            return;
        }

        alturaformatado = alturaformatado / 100;

        let IMC = pesoformatado / (alturaformatado * alturaformatado);
        setResultado(IMC.toFixed(2));

        if (IMC < 18.5) setClassificacao("Abaixo do peso");
        else if (IMC < 24.9) setClassificacao("Peso normal");
        else if (IMC < 29.9) setClassificacao("Sobrepeso");
        else if (IMC < 34.9) setClassificacao("Obesidade grau 1");
        else if (IMC < 39.9) setClassificacao("Obesidade grau 2");
        else setClassificacao("Obesidade grau 3 (severa)");
    };

    return (
        <View style={css.container}>
            <Text style={css.titulo}>IMC</Text>
            <View style={css.conteudo}>
                <View style={css.formulario}>
                    <TextInput
                        placeholder="Peso (kg)"
                        keyboardType="numeric"
                        value={peso}
                        onChangeText={setPeso}
                        style={css.input}
                    />
                    <TextInput
                        placeholder="Altura (cm)"
                        keyboardType="numeric"
                        value={altura}
                        onChangeText={setAltura}
                        style={css.input}
                    />
                    <TouchableOpacity style={css.botao} onPress={calcularIMC}>
                        <Text style={css.texto}>Calcular</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={css.sla}>
                <Text style={css.resultado}>IMC: {resultado}</Text>
                <Text style={css.classificacao}>{classificacao}</Text>
            </View>
        </View>
    );
}

const css = StyleSheet.create({
    container: {
        backgroundColor: '#DDA0DD',
        flex: 1,
        justifyContent: 'center',  // vertical
        alignItems: 'center',      // horizontal
    },

    conteudo: {
        width:'100%',
        backgroundColor: '#8A2BE2',
        marginVertical: 10,
        padding: 20, 
    },
    formulario: {
        width:'100%',
        height:200
    },
    input: {
        width: '100%',
        height: 40,
        borderRadius: 10,
        padding: 5,
        borderColor: '#000',
        borderWidth: 3,
        marginBottom: 10
    },
    titulo: {
        fontSize: 20,
        textAlign: 'center',
        //includeFontPadding: false,
    },

    sla: {
        backgroundColor: '#b381b6'
    }
});
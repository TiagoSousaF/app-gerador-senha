import { StyleSheet, Image, Text, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import Slider from '@react-native-community/slider';
import { View } from '@/components/Themed';

export default function TabOneScreen() {

  const [valor, setValor] = useState(8);

  return (
    <View style={styles.container}>
      <Image source={require('@/assets/images/logo.svg')} style={{ width: 200, height: 200 }} />
      <Text style={styles.title}>{valor} Caracteres</Text>
      <Slider
      style={{width: 200, height: 40}}
      minimumValue={8}
      maximumValue={16}
      thumbTintColor='#392DE9'
      minimumTrackTintColor='#F28D2C'
      step={1}
      value={valor}
      onValueChange={(novoValor) => setValor(novoValor)}
      />
      <TouchableOpacity style={styles.button} onPress={() => alert('Senha gerada com sucesso!')}>
        <Text style={styles.buttonText}>Gerar senha</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
  },
  button: {
    backgroundColor: '#392DE9',
    height: 50,
    width: "80%",
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,  
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});

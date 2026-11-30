import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (

       <View style={styles.container}>
      <Text style={styles.titulo}>App sena</Text>
    </View>
  );
}

const styles = StyleSheet.create({

    container: { flex: 1, backgroundColor: '#f5f5f5', alignItems: 'center', justifyContent: 'center', padding: 20 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' },
});
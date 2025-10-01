import { Button, StyleSheet, Text, View } from "react-native";


export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CONTADOR DE CLIQUES</Text>

      <View style={styles.actions}>
        <View style={{ flex: 1 }}>
          <Button color="#96C2DB" title="ADICIONAR"/>
        </View>
        <View style={{ width: 12 }} />
        <View style={{ flex: 1 }}>
          <Button color="#96C2DB" title="LIMPAR" />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16, 
    backgroundColor: '#0A1828', 
  },

  title: { 
    fontSize: 22, 
    fontWeight: '700',
    marginBottom: 30,
    color: '#96C2DB'
  },

  actions: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 12 
  },
})
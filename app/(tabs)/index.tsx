import { Button, FlatList, StyleSheet, Text, View } from "react-native";

type Click = { id: number; createdAt: string };

// 🔹 Array com 10 registros de exemplo
const mockData: Click[] = [
  { id: 1, createdAt: "2025-10-01T10:00:00.000Z" },
  { id: 2, createdAt: "2025-10-01T10:05:00.000Z" },
  { id: 3, createdAt: "2025-10-01T10:10:00.000Z" },
  { id: 4, createdAt: "2025-10-01T10:15:00.000Z" },
  { id: 5, createdAt: "2025-10-01T10:20:00.000Z" },
  { id: 6, createdAt: "2025-10-01T10:25:00.000Z" },
  { id: 7, createdAt: "2025-10-01T10:30:00.000Z" },
  { id: 8, createdAt: "2025-10-01T10:35:00.000Z" },
  { id: 9, createdAt: "2025-10-01T10:40:00.000Z" },
  { id: 10, createdAt: "2025-10-01T10:45:00.000Z" },
];

export default function HomeScreen() {
  const total = mockData.length;

  const renderRow = ({ item, index }: { item: Click; index: number }) => (
    <View style={styles.row}>
      <Text style={[styles.cell, styles.col1]}>{total - index}</Text>
      <Text style={[styles.cell, styles.col2]}>
        {new Date(item.createdAt).toLocaleString()}
      </Text>
    </View>
  );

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

      <View style={styles.table}>
        <Text style={styles.titleTable}>Registros de Cliques</Text>

        <View style={[styles.row, styles.headerRow]}>
          <Text style={[styles.headerCell, styles.col1]}>N°</Text>
          <Text style={[styles.headerCell, styles.col2]}>Data De Registro</Text>
        </View>

        <FlatList
          data={mockData}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderRow}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <Text style={styles.empty}>Sem registros ainda.</Text>
          }
          contentContainerStyle={{ paddingBottom: 24 }}
        />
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

  table: { 
    flex: 1, 
    width: '100%',
    marginTop: 8
  },

  titleTable: { 
    fontSize: 18, 
    fontWeight: '700', 
    marginBottom: 8,
    color: '#96C2DB'
  },

  row: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: 10, 
    paddingHorizontal: 6,
    backgroundColor: '#96c2db8b',
    color: 'white'
  },

  headerRow: { 
    backgroundColor: '#96C2DB', 
    borderTopLeftRadius: 8, 
    borderTopRightRadius: 8,
  },

  cell: { 
    fontSize: 14,
     color: 'rgba(127, 192, 227, 1)'
  },

  headerCell: { 
    fontSize: 14, 
    fontWeight: '700',
    color: '#0A182'
  },

  col1: {
    width: 50 
  },

  col2: { 
    flex: 1 
  },

  separator: { 
    height: 1,
    backgroundColor: '#0A1828'
  },

  empty: { 
    padding: 16, 
    color: '#122a45ff' 
  },
})
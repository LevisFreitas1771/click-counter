import { SERVER_URL } from "@/constants/server";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";

type Click = { id: number; createdAt: string };

export default function HomeScreen() {
  const [items, setItems] = useState<Click[]>([]);
  const total = items.length;

  async function loadAll() {
    try {
      const res = await fetch(`${SERVER_URL}/clicks?_sort=createdAt&_order=desc`);
      const data: Click[] = await res.json();
      setItems(data);
    } catch {
      console.warn("Falha ao buscar /clicks");
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadAll();
    }, [])
  );

  async function addClick() {
    try {
      const res = await fetch(`${SERVER_URL}/clicks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ createdAt: new Date().toISOString() }),
      });
      if (!res.ok) console.warn("POST /clicks falhou");
      await loadAll();
    } catch {
      console.warn("Erro ao salvar clique");
    }
  }

  async function clearClicks() {
    try {
      const res = await fetch(`${SERVER_URL}/clicks`);
      const data: Click[] = await res.json();
      await Promise.all(
        data.map((c) => fetch(`${SERVER_URL}/clicks/${c.id}`, { method: "DELETE" }))
      );
      await loadAll();
    } catch {
      console.warn("Erro ao limpar registros");
    }
  }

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
          <Button color="#96C2DB" title="ADICIONAR" onPress={addClick} />
        </View>
        <View style={{ width: 12 }} />
        <View style={{ flex: 1 }}>
          <Button color="#96C2DB" title="LIMPAR" onPress={clearClicks} disabled={total === 0} />
        </View>
      </View>

      <View style={styles.table}>
        <Text style={styles.titleTable}>Registros de Cliques</Text>

        <View style={[styles.row, styles.headerRow]}>
          <Text style={[styles.headerCell, styles.col1]}>N°</Text>
          <Text style={[styles.headerCell, styles.col2]}>Data De Registro</Text>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderRow}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={<Text style={styles.empty}>Sem registros ainda.</Text>}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      </View>
    </View>
  );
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

  btn: {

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
});

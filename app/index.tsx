import { Link } from "expo-router";
import { Text, View, Image, FlatList, StyleSheet } from "react-native";
 


const itens = [
  { id: "1", nome: "Mochila preta da adidas", onde: "Quadra de esportes - ADM", status: "PERDIDO", data: "hoje", emoji: "🎒" },
  { id: "2", nome: "Chaveiro com chaves", onde: "Biblioteca", status: "ENCONTRADO", data: "hoje", emoji: "🔑" },
  { id: "3", nome: "Fone de ouvido JBL", onde: "Sala 12  · MECA", status: "PERDIDO", data: "ontem", emoji: "📱" }
];
 


export default function Index() {
  return (
   
 
    <View style={styles.container}>
      <Text style={styles.title}>
        Achados  
      </Text>
      <Text style={styles.titles}><Text style={{color: "black", fontFamily: "Arial"}}>& </Text>Perdidos</Text>
      <Text style={styles.subtitle}>SENAI - Ricardo Lerner · 12 itens ativos</Text>

 
      <View style={styles.categoryContainer}>
        <Text style={styles.categoryTextT}>Todos</Text>
        <Text style={styles.categoryText}>Perdidos</Text>
        <Text style={styles.categoryText}>Encontrados</Text>
        <Text style={styles.categoryText}>Retirados</Text>
      </View>
 
      <FlatList
        data={itens}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.emoji}>{item.emoji}</Text>
 
            <View style={{ flex: 1 }}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.onde}>{item.onde}</Text>
            </View>
 
          </View>
        )}
      />
    </View>
 
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff42",
    padding: 20,
  },


  title: {
    fontSize: 24,
    fontWeight: "italic",
  },


  titles: {
    fontSize: 24,
    fontWeight: "italic",
    color: "red"
 

  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderColor: "#c9c9c9",
    borderWidth: 1,
  },
 

  emoji: {
    fontSize: 30,
    marginRight: 15,
    backgroundColor: "#c9c9c9",
    padding: 10,
    borderRadius: 5,
  },


  nome: {
    fontSize: 18,
    fontWeight: "italic",
  },


  onde: {
    fontSize: 14,
    color: "#555",
    fontStyle: "italic",
  },

 
  subtitle: {
    fontSize: 14,
    color: "#9c9c9c",
    marginBottom: 20,
    padding: 2,
  },

 
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },


  categoryText: {
    fontSize: 16,
    color: "#919191",
    borderColor: "#b6aeae",
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 15,
  },

 
  categoryTextT: {
    fontSize: 16,
    color: "#fff",
    backgroundColor: "#000000",
    borderColor: "#d8d2d2",
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 15,
  },
 
  })
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from "react-native";
import productController from "../controller/productController";

export default function ProductView() {
  const [name, setName] = useState("");
  const [list, setList] = useState([]);

  function add() {
    const result = productController.addProduct(name);

    if (result.error) {
      alert(result.error);
      return;
    }

    setList([...productController.getProducts()]);
    setName("");
  }

  function removeItem(id) {
    const updatedList = productController.removeProduct(id);
    setList([...updatedList]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Produtos</Text>
      <Text style={styles.subtitle}>Adicione e remova produtos facilmente</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Digite o nome do produto"
          placeholderTextColor="#999"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        <TouchableOpacity style={styles.addButton} onPress={add}>
          <Text style={styles.addButtonText}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum produto cadastrado ainda.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.productName}>{item.name}</Text>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => removeItem(item.id)}
            >
              <Text style={styles.deleteButtonText}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f7fb",
    padding: 20,
    paddingTop: 50
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 6
  },

  subtitle: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 20
  },

  inputContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4
  },

  input: {
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#1e293b",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 12
  },

  addButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center"
  },

  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold"
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3
  },

  productName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 12
  },

  deleteButton: {
    backgroundColor: "#ef4444",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center"
  },

  deleteButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14
  },

  emptyText: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 15,
    color: "#94a3b8"
  }
});
import React, { useState, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { loadTodos, saveTodos } from '../storage/todoStorage';
import TodoItem from '../components/TodoItem';

export default function HomeScreen({ navigation }) {
  const [todos, setTodos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const fetchTodos = async () => {
        const loaded = await loadTodos();
        setTodos(loaded);
      };
      fetchTodos();
    }, [])
  );

  const handleFinish = async (id) => {
    const updated = todos.map(t => t.id === id ? { ...t, finished: true } : t);
    setTodos(updated);
    await saveTodos(updated);
  };

  const handleDelete = async (id) => {
    const updated = todos.filter(t => t.id !== id);
    setTodos(updated);
    await saveTodos(updated);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>My Todo List</Text>
        <View style={styles.border}></View>
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TodoItem
              todo={item}
              onFinish={handleFinish}
              onDelete={handleDelete}
            />
          )}
        />
      </View>
      <View style={styles.footer}>
        <View style={styles.border_one}></View>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AddTodo')}>
          <Image source={require('./images/plus.png')} style={styles.icon} />
          <Text style={styles.buttonText}>ADD NEW TODO</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f0ff',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 10,
  },
  border: {
    borderBottomWidth: 4,
    borderBottomColor: '#4a4a4a',
    marginHorizontal: 16,
    marginBottom: 20,
  },
  border_one: {
    borderBottomWidth: 4,
    borderBottomColor: '#4a4a4a',
    marginHorizontal: 16,
    marginBottom: 20,
    marginTop: 20,
  },
  button: {
    backgroundColor: '#FFFDD0',
    flexDirection: 'row',
    padding: 15,
    marginHorizontal: 16,
    alignItems: 'center',
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'black',
  },
  buttonText: {
    fontSize: 20,
    color: 'black',
    fontWeight: 'bold',
  },
  icon: {
    width: 60,
    height: 60,
    marginRight: 8,
  },
  footer: {
    paddingBottom: 20,
  },
});
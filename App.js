import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.content}>
        <Text style={styles.title}>My Todo List</Text>
        <View style={styles.border}></View>
        <View style={styles.todoItem}>
          <Text style={styles.todoText}>Buy milk</Text>
        </View>
        <View style={styles.todoItem}>
          <Text style={styles.todoText}>Buy eggs</Text>
        </View>
        <View style={styles.todoItem}>
          <Text style={styles.todoText}>Buy bread</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.border_one}></View>
        <View style={styles.button}>
          <Text style={styles.buttonText}>ADD NEW TODO</Text>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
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
  todoItem: {
    backgroundColor: '#ADD8E6',
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 20,    
    marginTop: 5,
    borderRadius: 6,
  },
  todoText: {
    fontSize: 20,
    color: 'black',
  },
  button: {
    backgroundColor: '#1cb8eb',
    padding: 15,
    marginHorizontal: 16,
    alignItems: 'center',
    borderRadius: 6,
  },
  buttonText: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
  },
 footer: {
  paddingBottom: 20,
},
});
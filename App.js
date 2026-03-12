import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.content}>
        <Text style={styles.title}>My Todo List</Text>
        <View style={styles.border}></View>
        <View style={styles.todoItem}>
          <Text style={styles.todoText}>Do Milestone one</Text>
        </View>
        <View style={styles.todoItem}>
          <Text style={styles.todoText}>Do Milestone two</Text>
        </View>
        <View style={styles.todoItem}>
          <Text style={styles.todoText}>Do Milestone three</Text>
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
  todoItem: {
    backgroundColor: '#e5c7f2',
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 20,    
    marginTop: 5,
    borderRadius: 6,
    borderWidth:2,
    borderColor:'black'
  },
  todoText: {
    fontSize: 20,
    color: 'black',
  },
  button: {
    backgroundColor: '#FFFDD0',
    padding: 15,
    marginHorizontal: 16,
    alignItems: 'center',
    borderRadius: 6,
    borderWidth:2,
    borderColor:'black'
  },
  buttonText: {
    fontSize: 20,
    color: 'black',
    fontWeight: 'bold',
  },
 footer: {
  paddingBottom: 20,
},
});
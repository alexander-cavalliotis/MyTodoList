import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';

export default function HomeScreen({ navigation }) {
const [color1, setColor1] = useState('#e5c7f2');
  const [color2, setColor2] = useState('#e5c7f2');
  const [color3, setColor3] = useState('#e5c7f2');

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>My Todo List</Text>
        <View style={styles.border}></View>

        <TouchableOpacity
          style={[styles.todoItem, {backgroundColor: color1}]}
          onPress={() => setColor1(color1 === '#e5c7f2' ? '#ADD8E6' : '#e5c7f2')}
        >
          <Text style={styles.todoText}>Do Milestone one</Text>
          <Image source={require('./images/pencil.png')} style={styles.iconPencil} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.todoItem, {backgroundColor: color2}]}
          onPress={() => setColor2(color2 === '#e5c7f2' ? '#ADD8E6' : '#e5c7f2')}
        >
          <Text style={styles.todoText}>Do Milestone two</Text>
          <Image source={require('./images/pencil.png')} style={styles.iconPencil} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.todoItem, {backgroundColor: color3}]}
          onPress={() => setColor3(color3 === '#e5c7f2' ? '#ADD8E6' : '#e5c7f2')}
        >
          <Text style={styles.todoText}>Do Milestone three</Text>
          <Image source={require('./images/pencil.png')} style={styles.iconPencil} />
        </TouchableOpacity>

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
  todoItem: {
    backgroundColor: '#e5c7f2',
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 20,    
    marginTop: 5,
    borderRadius: 6,
    borderWidth:2,
    borderColor:'black',
    flexDirection: 'row',
  },
  todoText: {
    fontSize: 20,
    color: 'black',
  },
  button: {
    backgroundColor: '#FFFDD0',
    flexDirection: 'row',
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
icon: {
  width: 60,
  height: 60,
  marginRight: 8,
},
iconPencil: {
  width: 30,
  height: 30,
  marginRight: 8,
  left: 160,
},
 footer: {
  paddingBottom: 20,
},
});
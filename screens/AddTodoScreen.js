import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';
import { Image } from 'react-native';

export default function AddTodoScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.main}>Add New Todo</Text>
        <View style={styles.border}></View>

        <Text style={styles.title}>Title</Text>
        <TextInput style={styles.titleBar} placeholder="Enter title" />

        <Text style={styles.desc}>Description</Text>
        <TextInput style={styles.descBar} placeholder="Enter description" multiline />

      </View>
	<View style={styles.footer}>
  <View style={styles.border_one}></View>
  <View style={styles.buttonRow}>
    <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
      <Text style={styles.buttonText}>CANCEL</Text>
       <Image source = {require('./images/rubbish.png')} style = {styles.iconBin} />
    </TouchableOpacity>
    <TouchableOpacity style={styles.save}>
      <Text style={styles.saveText}>SAVE</Text>
     <Image source = {require('./images/save.png')} style = {styles.iconSave} />
    </TouchableOpacity>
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
  main: {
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
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 16,
    marginBottom: 5,
    marginTop: 10,
  },
  titleBar: {
    backgroundColor: 'white',
    padding: 12,
    marginHorizontal: 16,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'black',
    fontSize: 16,
  },
  desc: {
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 16,
    marginBottom: 5,
    marginTop: 10,
  },
  descBar: {
    backgroundColor: 'white',
    padding: 12,
    marginHorizontal: 16,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'black',
    fontSize: 16,
    height: 120,
    textAlignVertical: 'top',
  },
buttonRow: {
  flexDirection: 'row',
  marginHorizontal: 16,
  gap: 10,
},
button: {
  flex: 1,
  backgroundColor: '#FFFDD0',
  padding: 15,
  alignItems: 'center',
  borderRadius: 6,
  borderWidth: 2,
  borderColor: 'black',
  flexDirection: 'row',
},
save: {
  flex: 1,
  backgroundColor: '#FFFDD0',
  padding: 15,
  alignItems: 'center',
  borderRadius: 6,
  borderWidth: 2,
  borderColor: 'black',
  flexDirection: 'row',
},
iconBin: {
  width: 30,
  height: 30,
  marginRight: 8,
 left: 10,
},
iconSave: {
  width: 40,
  height: 40,
  marginRight: 8,
  left: 30,
},
  footer: {
    paddingBottom: 20,
  },
});
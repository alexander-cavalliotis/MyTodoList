import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function TodoItem({ todo, onFinish, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [color, setColor] = useState('#e5c7f2');

  return (
    <View style={styles.wrapper}>

      <View style={styles.row}>

        <TouchableOpacity
          style={[styles.todoMain, { backgroundColor: color }]}
          onPress={() => setColor(color === '#e5c7f2' ? '#ADD8E6' : '#e5c7f2')}
        >
          <Text style={styles.todoText}>{todo.title}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.todoExpand, { backgroundColor: color }]}
          onPress={() => setExpanded(!expanded)}
        >
          <Text style={styles.caret}>{expanded ? '▲' : '▼'}</Text>
        </TouchableOpacity>

      </View>

      {expanded && (
        <View style={[styles.expandedBox, { backgroundColor: color }]}>
          <Text style={styles.descText}>{todo.description}</Text>
          <View style={styles.controlPanel}>

            {!todo.finished && (
              <TouchableOpacity style={styles.tickBtn} onPress={() => onFinish(todo.id)}>
                <Text style={styles.tickText}>✔</Text>
              </TouchableOpacity>
            )}

            {/* Red delete */}
            <TouchableOpacity style={styles.deleteBtn} onPress={() => onDelete(todo.id)}>
              <Text style={styles.deleteText}>𝚾</Text>
            </TouchableOpacity>

          </View>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
    marginTop: 5,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'black',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
  },
  todoMain: {
    flex: 1,
    padding: 14,
  },
  todoExpand: {
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 2,
    borderLeftColor: 'black',
  },
  caret: {
    fontSize: 16,
  },
  todoText: {
    fontSize: 20,
    color: 'black',
  },
  expandedBox: {
    padding: 14,
    borderTopWidth: 2,
    borderTopColor: 'black',
  },
  descText: {
    fontSize: 16,
    color: 'black',
    marginBottom: 10,
  },
  controlPanel: {
    flexDirection: 'row',
    gap: 10,
  },
  tickBtn: {
    backgroundColor: 'green',
    padding: 8,
    borderRadius: 6,
    width: 40,
    alignItems: 'center',
  },
  tickText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  deleteBtn: {
    backgroundColor: 'red',
    padding: 8,
    borderRadius: 6,
    width: 40,
    alignItems: 'center',
  },
  deleteText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
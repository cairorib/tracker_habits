import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const menuItems = [
  { label: 'Categorias', icon: 'grid' },
  { label: 'Favoritos', icon: 'heart' },
  { label: 'Presentes', icon: 'gift' },
  { label: 'Mais vendidos', icon: 'flame' },
];

export default function MenuGrid() {
  return (  
    <View style={styles.container}>
      {menuItems.map((item, index) => (
        <TouchableOpacity key={index} style={styles.item}>
          <Ionicons name="grid" size={32} color="#333" />
          <Text style={styles.label}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 20,
  },
  item: {
    width: '40%',
    aspectRatio: 1,
    marginVertical: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginTop: 8,
    fontSize: 14,
    color: '#333',
  },
});

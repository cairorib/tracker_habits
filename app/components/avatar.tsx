import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AvatarScroll() {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
      {cards.map((card, index) => (
        <View key={index} style={[styles.card, { backgroundColor: card.color }]}>
          <Text style={styles.bank}>{card.bank}</Text>
          <Text style={styles.number}>{card.number}</Text>
          <Text style={styles.name}>{card.name}</Text>
         
          <Text style={styles.expiry}>Exp: {card.expiry}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const cards = [
  {
    bank: 'Banco Azul',
    number: '**** **** **** 1234',
    name: 'Cairo S.',
    expiry: '12/28',
    color: '#0057FF',
  },
  {
    bank: 'Banco Verde',
    number: '**** **** **** 5678',
    name: 'Cairo S.',
    expiry: '08/27',
    color: '#00C896',
  },
  {
    bank: 'Banco Preto',
    number: '**** **** **** 9012',
    name: 'Cairo S.',
    expiry: '03/26',
    color: '#333',
  },
  {
    bank: 'Banco Preto',
    number: '**** **** **** 9012',
    name: 'Cairo S.',
    expiry: '03/26',
    color: '#333',
  },
];

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 10,
    marginTop: 20,
  },
  card: {
    width: 100,
    height: 100,
    borderRadius: 50,
    padding: 20,
    marginRight: 15,
    justifyContent: 'space-between',
  },
  bank: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  number: {
    color: '#fff',
    fontSize: 16,
    letterSpacing: 2,
  },
  name: {
    color: '#fff',
    fontSize: 14,
  },
  expiry: {
    color: '#fff',
    fontSize: 12,
    alignSelf: 'flex-end',
  },
});

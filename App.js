
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet
} from 'react-native';

export default function App() {
  const [link, setLink] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const routes = [
    {
      path: '/pickup/booked',
      title: 'Pickup Booked',
      message: 'Your waste pickup has been successfully booked!'
    },
    {
      path: '/pickup/rate',
      title: 'Rate Your Pickup',
      message: 'Please rate your recent waste pickup service.'
    },
    {
      path: '/pickup/change-date',
      title: 'Change Pickup Date',
      message: 'Choose a new date for your waste pickup.'
    },
    {
      path: '/ward/rates',
      title: 'Ward Rates',
      message: 'View the waste collection rates in your ward.'
    },
    {
      path: '/referral',
      title: 'Referral Invitation',
      message: 'Invite your friends to use the Taraazu Home App!'
    }
  ];

  const openLink = (url) => {
    const value = url.trim();

    if (!value) {
      setMessage('Please enter a link.');
      setError(true);
      return;
    }

    const found = routes.find(item => value.includes(item.path));

    if (found) {
      setMessage(found.title + '\n\n' + found.message);
      setError(false);
    } else {
      setMessage(
        'Sorry! This link is invalid or unavailable. Please check your link and try again.'
      );
      setError(true);
    }
  };

  const links = [
    'https://taraazu.example/pickup/booked',
    'https://taraazu.example/pickup/rate',
    'https://taraazu.example/pickup/change-date',
    'https://taraazu.example/ward/rates',
    'https://taraazu.example/referral'
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.logo}>♻️ TARAAZU HOME</Text>

      <Text style={styles.heading}>Deep-Link Router</Text>

      <Text style={styles.subtitle}>
        Smart and Secure Mobile App Navigation
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Taraazu Home</Text>

        <Text style={styles.welcome}>
          Welcome! Select an option below.
        </Text>

        {message !== '' && (
          <Text style={error ? styles.error : styles.success}>
            {message}
          </Text>
        )}
      </View>

      <Text style={styles.section}>Test Your Deep Links</Text>

      <TextInput
        style={styles.input}
        placeholder="Paste your deep link here"
        value={link}
        onChangeText={setLink}
        autoCapitalize="none"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => openLink(link)}
      >
        <Text style={styles.buttonText}>OPEN LINK</Text>
      </TouchableOpacity>

      <Text style={styles.section}>Available Five Links</Text>

      {links.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.linkCard}
          onPress={() => {
            setLink(item);
            openLink(item);
          }}
        >
          <Text style={styles.linkTitle}>
            {index + 1}. {routes[index].title}
          </Text>

          <Text style={styles.url}>{item}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={styles.errorButton}
        onPress={() => openLink('https://invalid.example/test')}
      >
        <Text style={styles.buttonText}>TEST INVALID LINK</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Taraazu Home © 2026{"\n"}
        Secure Deep-Link Router
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F0F7F2',
    flexGrow: 1
  },

  logo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#147D45',
    textAlign: 'center',
    marginTop: 30
  },

  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#183D2A',
    textAlign: 'center',
    marginTop: 20
  },

  subtitle: {
    textAlign: 'center',
    color: '#777777',
    marginBottom: 25
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 15,
    marginBottom: 25
  },

  cardTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#147D45',
    textAlign: 'center'
  },

  welcome: {
    textAlign: 'center',
    marginTop: 12,
    fontSize: 16
  },

  success: {
    color: '#147D45',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    padding: 12,
    backgroundColor: '#DDF5E5'
  },

  error: {
    color: '#D62828',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20
  },

  section: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#183D2A',
    marginBottom: 15
  },

  input: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#BBBBBB',
    marginBottom: 15,
    fontSize: 14
  },

  button: {
    backgroundColor: '#147D45',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 25
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  },

  linkCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#147D45'
  },

  linkTitle: {
    color: '#183D2A',
    fontSize: 16,
    fontWeight: 'bold'
  },

  url: {
    color: '#777777',
    fontSize: 11,
    marginTop: 8
  },

  errorButton: {
    backgroundColor: '#D62828',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18
  },

  footer: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 20,
    lineHeight: 25
  }
});

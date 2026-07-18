import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {

  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const name = "SIR HARROLD";

  return (
    <View style={styles.container}>

      <View style={styles.locationCard}>
        <Text style={styles.white}>
          NASUGBU BATANGAS, PH
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>
         🕑 CURRENT TIME
        </Text>

        <Text style={styles.time}>
          {now.toLocaleTimeString()}
        </Text>

        <Text style={styles.white}>
          {now.toDateString()}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>
         ? WEATHER UPDATES
        </Text>

        <Text style={styles.temp}>
          31°C
        </Text>

        <Text style={styles.white}>
          Partly Cloudy
        </Text>

        <View style={styles.weatherBox}>

          <View style={styles.weatherItem}>
            <Text style={styles.white}>
              HUMIDITY
            </Text>

            <Text style={styles.white}>
              65%
            </Text>
          </View>

          <View>
            <Text style={styles.white}>|</Text>
          </View>

          <View style={styles.weatherItem}>
            <Text style={styles.white}>
              WIND
            </Text>

            <Text style={styles.white}>
              12 km/h
            </Text>
          </View>

        </View>
      </View>



button onPress={() => navigation.navigate('Details')} style={styles.button}>
        <Text style={styles.buttonText}>Go to Details</Text>
      </button> 


      <View style={styles.nameCard}>

        <Text style={styles.title}>
          REACT NATIVE
        </Text>

        <Text style={styles.nameStyle}>
          {name}
        </Text>
  
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#4A0E17',
    justifyContent: 'center',
    alignItems: 'center',
  },

  locationCard: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: 12,
    borderRadius: 20,
    width: 250,
    marginBottom: 15,
  },

  card: {
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: 20,
    borderRadius: 20,
    marginTop: 15,
    width: 350,
  },

  nameCard: {
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: 20,
    borderRadius: 20,
    marginTop: 15,
    width: 350,
   
  },

  title: {
    color: '#D4AF37',
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 10,
  },

  white: {
    color: '#FFFFFF',
  },

  time: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  temp: {
    color: '#FFFFFF',
    fontSize: 55,
    fontWeight: 'bold',
    marginTop: 10,
  },

  nameStyle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 10,
      textAlign: 'center',
  },

  weatherBox: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  weatherItem: {
    alignItems: 'center',
    flex: 1,
  },

});
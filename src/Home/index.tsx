import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

import { styles } from './styles';

import batLogo from '../../assets/batman-logo.png'

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function Home({navigation}: Props) {
  return (
    <View style={styles.container}>
      <Image source={batLogo} style={styles.image}></Image>
      <TouchableOpacity
        style={styles.activateButton}
        onPress={() => navigation.navigate('Form', { id: '42' })}
      >
        <Text style={styles.buttonText}>Activate Bat signal</Text>
      </TouchableOpacity>
    </View>
  );
}
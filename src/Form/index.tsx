import React from 'react';
import { View, Text, TextInput, Image } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

import { styles } from './styles';
import Batlogo from '../../assets/batman-logo.png'

type Props = NativeStackScreenProps<RootStackParamList, 'Form'>;

export function Form({ route, navigation }: Props) {

  const id = route.params?.id ?? 'sem id';

  return (
    <View style={styles.container}>
      <Image source={Batlogo} style={styles.batlogo}/>
      <Text style={styles.descriptionInput}>Name:</Text>
      <TextInput style={styles.input} placeholder='Name'></TextInput>
      <Text style={styles.descriptionInput}>Phone number:</Text>
      <TextInput style={styles.input} placeholder='Phone Number' keyboardType='phone-pad'></TextInput>
      <Text style={styles.descriptionInput}>E-mail:</Text>
      <TextInput style={styles.input} placeholder='E-mail'></TextInput>
      <Text style={styles.descriptionInput}>Current location:</Text>
      <TextInput multiline style={styles.longTextInput} textAlignVertical="top" placeholder='Current location'/>
      <Text style={styles.descriptionInput}>Observations:</Text>
      <TextInput multiline style={styles.longTextInput} textAlignVertical="top" placeholder='Observations'/>
      <Text style={styles.button}>Send</Text>
    </View>
  );
}
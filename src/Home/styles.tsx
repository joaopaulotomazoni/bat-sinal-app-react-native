import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  image:{
    marginTop: 200, 
    height: 150,
    width:150,
  },
  activateButton:{
    marginBottom: 200,
    borderWidth: 2,
    padding: 5,
    borderRadius: 5,
    backgroundColor: '#000000',
  },
  buttonText: {
    fontSize: 20,
    color: '#FFF'
  },
});
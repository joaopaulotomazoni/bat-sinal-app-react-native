import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  button:{
    marginBottom: 200,
    borderWidth: 2,
    padding: 5,
    borderRadius: 5,
    backgroundColor: '#000000',
    marginHorizontal: 10,
    color: '#fff',
    display: 'flex',
    textAlign:'center',
    marginTop: 10,
  },
  input:{
    backgroundColor: '#fff',
    borderWidth: 0.5,
    borderColor: '#000',
    margin: 10,
    borderRadius: 4
  },
  longTextInput:{
    backgroundColor: '#fff',
    borderWidth: 0.5,
    borderColor: '#000',
    margin: 10,
    borderRadius: 4,
    height: 155,  
  },
  descriptionInput:{
    margin: 10,
    marginBottom: 0,
    fontSize: 16,
    fontWeight: 'bold',
  },
  batlogo:{
    width: 50,
    height: 50,
    marginTop: 20,
  }
});
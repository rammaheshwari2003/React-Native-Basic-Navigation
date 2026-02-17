import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'

const Login = ({navigation}) => {
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text style={{fontSize:30}}>Login</Text>
      <Button title='Go To Home' onPress={()=> navigation.navigate("Home")}/>
    </View>
  )
}

export default Login

const styles = StyleSheet.create({})
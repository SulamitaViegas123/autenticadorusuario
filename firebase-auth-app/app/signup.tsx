import { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import { router } from "expo-router";

import { firebaseAuth } from "../services/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

export default function Signup() {

 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const signUp = async () => {

  try {

   await createUserWithEmailAndPassword(
    firebaseAuth,
    email,
    password
   );

   router.push("/success");

  } catch (error) {

   router.push("/error");

  }

 };

 return (

  <View style={styles.container}>

   <TextInput
    style={styles.input}
    placeholder="Email"
    placeholderTextColor="#aaa"
    onChangeText={setEmail}
   />

   <TextInput
    style={styles.input}
    placeholder="Senha"
    placeholderTextColor="#aaa"
    secureTextEntry
    onChangeText={setPassword}
   />

   <Button
    title="Cadastrar"
    color="#22c55e"
    onPress={signUp}
   />

   <Button
    title="Voltar"
    color="#16a34a"
    onPress={() => router.push("/")}
   />

  </View>

 );
}

const styles = StyleSheet.create({

 container:{
  flex:1,
  justifyContent:"center",
  alignItems:"center",
  backgroundColor:"#1e1e1e",
  padding:20,
  gap:15
 },

 input:{
  width:"100%",
  borderWidth:2,
  borderColor:"#22c55e",
  backgroundColor:"#2a2a2a",
  borderRadius:10,
  padding:12,
  color:"#fff"
 }

});
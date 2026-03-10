import { View, Text, Button, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Success(){

 return(

  <View style={styles.container}>

   <Text style={styles.text}>
    Operação realizada com sucesso!
   </Text>

   <Button
    title="Voltar ao login"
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
  backgroundColor:"#1e1e1e"
 },

 text:{
  color:"#22c55e",
  fontSize:20,
  marginBottom:20
 }

});
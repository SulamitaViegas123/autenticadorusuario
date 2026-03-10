import { View, Text, Button, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Error(){

 return(

  <View style={styles.container}>

   <Text style={styles.text}>
    Algo deu errado 
   </Text>

   <Button
    title="Tentar novamente"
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
  color:"#ef4444",
  fontSize:20,
  marginBottom:20
 }

});
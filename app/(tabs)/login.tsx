import { ThemedView } from "@/components/themed-view";
import { StyleSheet, TextInput } from "react-native";

export default function LoginScreen() {
  return(
    <ThemedView style={styles.container}>
      <text> Login </text>
      <TextInput
        style={styles.input}
      />  
      <TextInput
        style={styles.input}
      />
    </ThemedView>
  );
}
const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#c0ab4f',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  
  input:{
    width: '100%',
    height: 48,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 16,
    fontSize: 16,
    borderWidth:1,
    borderColor: '#2aa163'
  }
});

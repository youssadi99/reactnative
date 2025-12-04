import { Link } from 'expo-router';
import { View, Text , StyleSheet} from 'react-native';
export default function HomeScreen() {
  return <View style={styles.container}>
            <Text style={styles.text}>Welcome to the Home Screen!</Text>
            <Link href="/camera" style={styles.text}>Go to Camera</Link>
    </View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,    
    backgroundColor: '#f2e9e9ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text:{
    fontSize:20,
    fontWeight:'bold',
    color:'#db0f9eff'
  }
});
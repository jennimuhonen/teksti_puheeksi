import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Button, TextInput } from 'react-native';
import * as Speech from 'expo-speech';
import SegmentedControl from '@react-native-segmented-control/segmented-control';
import { useState } from 'react';

/* 
Lähteet: 
Expo SDK Speech: https://docs.expo.dev/versions/latest/sdk/speech/
Segmented-Control: https://github.com/react-native-segmented-control/segmented-control?tab=readme-ov-file
ChatGPT: auttoi kielivalintojen muotoilussa + SegmentedControllin muotoilussa toimintakelpoiseksi
*/

export default function App() {

  const [speach, setSpeach] = useState("");
  const [language, setLanguage] = useState("en-US")

  const labels = ['English', 'Suomi', 'Svenska']
  const languages = ['en-US', 'fi-FI', 'sv-SE'];

  const speak = () => {
    Speech.speak(speach, { language: language });
  }

  return (
    <View style={styles.container}>
      <SegmentedControl
        values={labels}
        selectedIndex={languages.indexOf(language)}
        onChange={(event) => {
          const index = event.nativeEvent.selectedSegmentIndex;
          setLanguage(languages[index]);
        }}
        style={{ width: 300 }}
      />
      <TextInput
        style={styles.textInput}
        placeholder='Type here what you want to say'
        onChangeText={text => setSpeach(text)}
        value={speach}
        keyboardType='text'
      />
      <Button title='Say it!' onPress={speak} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    borderWidth: 1,
    borderColor: 'black',
    padding: 5,
    width: 250,
    marginTop: 15,
    marginBottom: 15,
  }
});

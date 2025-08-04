import { Image, Text, TouchableOpacity, View } from "react-native";
import Colors from "./../constant/Colors";
import { StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function IndexScreen() {
  const router = useRouter();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.WHITE,
      }}
    >
      <Image
        source={require("./../assets/images/landing.png")}
        style={{ width: "100%", height: 400, marginTop: 70 }}
      ></Image>
      <View
        style={{
          padding: 20,
          backgroundColor: Colors.PRIMARY,
          height: "100%",
          borderTopLeftRadius: 35,
          borderTopRightRadius: 35,
        }}
      >
        <Text
          style={{
            fontSize: 35,
            fontWeight: "bold",
            textAlign: "center",
            fontFamily: "outfit-bold",
            color: Colors.WHITE,
          }}
        >
          Welcome to Smart Study
        </Text>
        <Text
          style={{
            fontSize: 20,
            marginTop: 15,
            fontFamily: "outfit",
            textAlign: "center",
            color: Colors.WHITE,
          }}
        >
          Transform your ideas into engaging educational content, effortlessly
          with AI!{"\n"} 📚🤖
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/signUp')}
        >
          <Text style={[styles.buttonText, { color: Colors.PRIMARY }]}>
            Get Started
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: Colors.PRIMARY,
              borderWidth: 1,
              borderColor: Colors.WHITE,
            },
          ]}onPress={() => router.push('/signIn')}
        >
          <Text style={[styles.buttonText, { color: Colors.WHITE }]}>
            Already have an Account?
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 15,
    backgroundColor: Colors.WHITE,
    marginTop: 20,
    borderRadius: 10,
  },
  buttonText: { textAlign: "center", fontFamily: "outfit", fontSize: 18 },
});

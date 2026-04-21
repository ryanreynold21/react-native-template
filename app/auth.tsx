import {
  KeyboardAvoidingView,
  Platform,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";

const AuthScreen = () => {
  const [isSignUp, setIsSignUp] = useState(true);

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View className="flex-1 justify-center px-6">
        
        {/* Title */}
        <Text className="text-2xl font-bold text-center mb-8">
          {isSignUp ? "Create An Account!" : "Welcome Back!"}
        </Text>

        {/* Email Input */}
        <TextInput
          placeholder="Email"
          className="border border-gray-300 rounded-lg p-4 mb-4"
          placeholderTextColor="#888"
        />

        {/* Password Input */}
        <TextInput
          placeholder="Password"
          secureTextEntry
          className="border border-gray-300 rounded-lg p-4 mb-6"
          placeholderTextColor="#888"
        />

        {/* Button */}
        <TouchableOpacity className="bg-black py-4 rounded-lg">
          <Text className="text-white text-center font-semibold">
            {isSignUp ? "Sign Up" : "Sign In"}
          </Text>
        </TouchableOpacity>

        {/* Switch Text */}
        <View className="flex-row justify-center mt-6">
          <Text className="text-gray-500">
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
          </Text>

          <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)}>
            <Text className="text-black font-semibold">
              {isSignUp ? "Sign In" : "Sign Up"}
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </KeyboardAvoidingView>
  );
};

export default AuthScreen;
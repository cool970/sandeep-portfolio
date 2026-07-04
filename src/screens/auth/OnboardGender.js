import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const OnboardGender = ({ navigation }) => {
  const [selectedGender, setSelectedGender] = useState(null);

  const handleContinue = () => {
    if (selectedGender) {
      navigation.navigate('OnboardRole', { gender: selectedGender });
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-6 py-12">
        <Text className="text-4xl font-bold mb-2" style={{ color: '#C2407A' }}>
          Tell us about yourself
        </Text>
        <Text className="text-base text-gray-600 mb-12">
          This helps us personalize your experience
        </Text>

        <View className="flex-row gap-4 mb-8">
          <TouchableOpacity
            onPress={() => setSelectedGender('female')}
            className={`flex-1 rounded-2xl p-6 items-center justify-center border-2`}
            style={{
              backgroundColor:
                selectedGender === 'female' ? '#FFF0F6' : '#f9fafb',
              borderColor: selectedGender === 'female' ? '#C2407A' : '#e5e7eb',
            }}
          >
            <Text className="text-5xl mb-3">👩</Text>
            <Text className="font-bold text-lg" style={{
              color: selectedGender === 'female' ? '#C2407A' : '#666'
            }}>
              Female
            </Text>
            {selectedGender === 'female' && (
              <Ionicons
                name="checkmark-circle"
                size={24}
                color="#C2407A"
                style={{ position: 'absolute', top: 10, right: 10 }}
              />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSelectedGender('male')}
            className={`flex-1 rounded-2xl p-6 items-center justify-center border-2`}
            style={{
              backgroundColor:
                selectedGender === 'male' ? '#EEF4FF' : '#f9fafb',
              borderColor: selectedGender === 'male' ? '#1A5FA8' : '#e5e7eb',
            }}
          >
            <Text className="text-5xl mb-3">👨</Text>
            <Text className="font-bold text-lg" style={{
              color: selectedGender === 'male' ? '#1A5FA8' : '#666'
            }}>
              Male
            </Text>
            {selectedGender === 'male' && (
              <Ionicons
                name="checkmark-circle"
                size={24}
                color="#1A5FA8"
                style={{ position: 'absolute', top: 10, right: 10 }}
              />
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={handleContinue}
          disabled={!selectedGender}
          className="rounded-xl py-4 items-center"
          style={{
            backgroundColor: selectedGender ? '#C2407A' : '#ccc',
          }}
        >
          <Text className="text-white font-bold text-lg">
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default OnboardGender;

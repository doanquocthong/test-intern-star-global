import { Pressable, Text, StyleSheet } from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { useLanguage } from '../hook/useLanguage';
import { Ionicons } from '@expo/vector-icons';

export default function LanguageToggleButton() {
  const { colors, isDark } = useContext(ThemeContext);
  const { lang, toggleLang } = useLanguage();

  return (
    <Pressable
      onPress={toggleLang}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 6,
          paddingHorizontal: 12,
          backgroundColor: isDark ? '#374151' : '#F3F4F6',
          borderRadius: 20,
          opacity: pressed ? 0.7 : 1,
          marginRight: 8,
        }
      ]}
    >
      <Ionicons 
        name="language-outline" 
        size={16} 
        color={isDark ? "#38BDF8" : "#2563EB"} 
        style={{ marginRight: 4 }}
      />
      <Text style={{ color: isDark ? '#FFF' : '#1F2937', fontWeight: '600', fontSize: 13 }}>
        {lang === 'vi' ? 'VI' : 'EN'}
      </Text>
    </Pressable>
  );
}
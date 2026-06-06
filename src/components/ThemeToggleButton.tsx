import { Pressable, Text } from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

export default function ThemeToggleButton() {
  const { isDark, toggleTheme, colors } = useContext(ThemeContext);

  return (
    <Pressable
      onPress={toggleTheme}
      style={{
        padding: 10,
        backgroundColor: colors.primary,
        borderRadius: 8,
      }}
    >
      <Text style={{ color: '#fff' }}>
        {isDark ? 'Switch to Light' : 'Switch to Dark'}
      </Text>
    </Pressable>
  );
}
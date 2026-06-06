import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function AboutScreen() {
  const { colors } = useContext(ThemeContext);
  const styles = getStyles(colors);

  return (
    <ScrollView style={styles.container}>
      
      <View style={styles.section}>
        <Text style={styles.title}>
          About This App
        </Text>
        <Text style={styles.desc}>
          This is a simple mobile application built using React Native for a technical assessment.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Features
        </Text>
        <Text style={styles.cardText}>
          • Home screen with articles{"\n"}
          • Article detail view{"\n"}
          • Contact form with email sending{"\n"}
          • Light/Dark theme support
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Developer
        </Text>
        <Text style={styles.cardText}>
          Built with React Native + Expo{"\n"}
          Version: 1.0.0
        </Text>
      </View>

      {/* FOOTER */}
      <View style={styles.footerContainer}>
        <View style={styles.footerDivider} />
        
        <Text style={styles.footerBrand}>StarGlobal 3D</Text>
        <Text style={styles.footerText}>Email: info@starglobal3d.com</Text>
        <Text style={styles.footerText}>Phone: +84 28 6683 9444</Text>
        
        <View style={styles.socialContainer}>
          <Ionicons name="logo-facebook" size={24} color={colors.primary} style={styles.socialIcon} />
          <Ionicons name="logo-youtube" size={24} color="#EF4444" style={styles.socialIcon} />
          <Ionicons name="logo-linkedin" size={24} color="#0077B5" style={styles.socialIcon} />
          <Ionicons name="globe-outline" size={24} color={colors.text} style={styles.socialIcon} />
        </View>

        <Text style={styles.footerCopyright}>
          © 2026 StarGlobal. All rights reserved.
        </Text>
      </View>
      
    </ScrollView>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    color: colors.text,
  },
  desc: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.text,
  },
  card: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: colors.card,
    borderColor: colors.border,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: colors.text,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.text,
  },
  footerContainer: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: colors.background,
    marginTop: 20,
    marginBottom: 10,
  },
  footerDivider: {
    width: '100%',
    height: 1,
    backgroundColor: colors.border,
    marginBottom: 20,
  },
  footerBrand: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  footerText: {
    fontSize: 13,
    color: colors.muted,
    marginBottom: 4,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 16,
  },
  socialIcon: {
    marginHorizontal: 12,
  },
  footerCopyright: {
    fontSize: 11,
    color: colors.muted,
    marginTop: 8,
  },
});
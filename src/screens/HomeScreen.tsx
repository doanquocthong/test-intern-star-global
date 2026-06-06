import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from '../context/ThemeContext';
import { useLanguage } from '../hook/useLanguage';
import { articles } from '../data/articles';
import ArticleCard from '../components/ArticleCard';
import { useContext } from 'react';
import ContactForm from '../components/ContactForm';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const { colors } = useContext(ThemeContext);
  const { t } = useLanguage();

  const styles = getStyles(colors);

  return (
    <ScrollView style={styles.container}>
      
      {/* HERO */}
      <View style={styles.heroContainer}>
        <Text style={styles.heroTitle}>
          {t.welcome}
        </Text>
        <Text style={styles.heroSubtitle}>
          Build modern mobile apps with React Native
        </Text>
      </View>

      {/* TITLE */}
      <Text style={styles.sectionTitle}>
        {t.latestArticles}
      </Text>

      {/* LIST */}
      <View style={styles.listContainer}>
        {articles.map((item) => (
          <ArticleCard
            key={item.id}
            item={item}
            onPress={() =>
              navigation.navigate('ArticleDetail', {
                articleId: item.id,
              })
            }
          />
        ))}
      </View>
      
      {/* CONTACT FORM */}
      <ContactForm />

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
  heroContainer: {
    padding: 20,
    backgroundColor: colors.primary, 
    margin: 16,
    borderRadius: 12,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  heroSubtitle: {
    color: '#E0E7FF',
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    paddingHorizontal: 16,
    marginBottom: 10,
    color: colors.text, 
  },
  listContainer: {
    paddingHorizontal: 16,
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
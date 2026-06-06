import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useContext } from 'react';
import { articles } from '../data/articles';
import { ThemeContext } from '../context/ThemeContext';
import { useLanguage } from '../hook/useLanguage';

export default function ArticleDetailScreen() {
  const route = useRoute<any>();
  const { articleId } = route.params;

  const { colors } = useContext(ThemeContext);
  const { lang } = useLanguage();
  const styles = getStyles(colors);

  const article = articles.find((a) => a.id === articleId);

  if (!article) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.text }}>Article not found</Text>
      </View>
    );
  }

  const localizedArticle = article[lang as 'vi' | 'en'];

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: article.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{localizedArticle.title}</Text>
        <Text style={styles.desc}>{localizedArticle.description}</Text>

        <View style={styles.divider} />

        <Text style={styles.body}>{localizedArticle.content}</Text>
      </View>
    </ScrollView>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: 220,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  desc: {
    marginTop: 6,
    fontSize: 14,
    color: colors.muted,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 12,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});
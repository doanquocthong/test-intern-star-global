import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { useLanguage } from '../hook/useLanguage';

export default function ArticleCard({ item, onPress }: any) {
  const { colors } = useContext(ThemeContext);
  const { t, lang } = useLanguage();
  
  const styles = getStyles(colors);

  // Lấy dữ liệu chữ theo ngôn ngữ hiện tại (mặc định fallback về 'vi' nếu lỗi)
  const localizedData = item[lang] || item['vi'] || item;

  return (
    <Pressable onPress={onPress} style={styles.card}>
      {/* Ảnh luôn nằm ở gốc của item nên item.image chắc chắn sẽ chạy */}
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {localizedData.title}
        </Text>
        <Text style={styles.desc} numberOfLines={3}>
          {localizedData.description}
        </Text>

        <Text style={styles.link}>{t.readMore || 'Read more'} →</Text>
      </View>
    </Pressable>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  card: {
    backgroundColor: colors.card, 
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border, 
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: '#E5E7EB', // Đổ màu nền xám nhẹ trong lúc đợi tải ảnh
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text, 
  },
  desc: {
    fontSize: 13,
    color: colors.muted, 
    marginTop: 4,
  },
  link: {
    marginTop: 10,
    color: colors.primary,
    fontWeight: '600',
  },
});
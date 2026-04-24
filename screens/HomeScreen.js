import React, { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const COLORS = {
  background: '#f7f2eb',
  surface: '#fffaf4',
  surfaceMuted: '#f1e7da',
  hero: '#2f5d46',
  heroBadge: '#dff3e8',
  heroBadgeText: '#2f5d46',
  primaryText: '#3f281b',
  secondaryText: '#7a5a46',
  titleOnDark: '#f3fff8',
  subtitleOnDark: '#d4ecdf',
  inputBg: '#fff5eb',
  inputBorder: '#e5d0bd',
  promo: '#6b412b',
  promoLabel: '#f6ddcb',
  promoText: '#fceddf',
  promoButtonBg: '#ffe9d5',
  promoButtonText: '#5b351f',
  accent: '#a6683f',
  accentAlt: '#c38359',
  outline: '#5d3a26',
  border: '#ead7c6',
  imageBase: '#efe0d2',
  buttonTextLight: '#fffaf4',
};

export default function HomeScreen() {
  const [searchText, setSearchText] = useState('');

  const handleReserveTable = () => {
    Alert.alert('Reservation Request', 'Thanks! We will contact you shortly.');
  };

  const handleOrderNow = () => {
    Alert.alert('Order Placed', 'Your coffee is now being prepared.');
  };

  const handleCallUs = () => {
    Alert.alert('Contact', 'Call us at 09309522737');
  };

  const categories = [
    {
      name: 'Espresso',
      subtitle: 'Bold and rich',
      image:
        'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=500&q=80',
    },
    {
      name: 'Cold Brew',
      subtitle: 'Smooth and chilled',
      image:
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=80',
    },
    {
      name: 'Pastries',
      subtitle: 'Freshly baked',
      image:
        'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80',
    },
    {
      name: 'Sandwiches',
      subtitle: 'Made to order',
      image:
        'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=500&q=80',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.heroTextBlock}>
            <Text style={styles.shopName}>Ronnel & Brent Cafe</Text>
            <Text style={styles.tagline}>Your neighborhood coffee house</Text>
          </View>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>Open now</Text>
          </View>
        </View>

        <View style={styles.searchSection}>
          <Text style={styles.sectionTitle}>Find your next cup</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search coffee, tea, pastries..."
            placeholderTextColor={COLORS.secondaryText}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        <View style={styles.quickInfoRow}>
          <View style={styles.quickInfoCard}>
            <Text style={styles.quickInfoValue}>12 min</Text>
            <Text style={styles.quickInfoLabel}>Avg wait time</Text>
          </View>
          <View style={styles.quickInfoCard}>
            <Text style={styles.quickInfoValue}>4.9</Text>
            <Text style={styles.quickInfoLabel}>Guest rating</Text>
          </View>
          <View style={styles.quickInfoCard}>
            <Text style={styles.quickInfoValue}>7 AM</Text>
            <Text style={styles.quickInfoLabel}>Daily opening</Text>
          </View>
        </View>

        <View style={styles.promoCard}>
          <Text style={styles.promoLabel}>Today&apos;s Feature</Text>
          <Text style={styles.promoTitle}>Caramel Macchiato - 20% off</Text>
          <Text style={styles.promoText}>
            Enjoy our signature espresso with steamed milk and caramel drizzle for a limited time.
          </Text>
          <Pressable style={styles.promoButton} onPress={handleOrderNow}>
            <Text style={styles.promoButtonText}>Claim offer</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular categories</Text>
          <Text style={styles.sectionAction}>See all</Text>
        </View>
        <View style={styles.grid}>
          {categories.map((category) => (
            <View key={category.name} style={styles.categoryCard}>
              <View style={styles.categoryImageBase}>
                <Image source={{ uri: category.image }} style={styles.categoryImage} resizeMode="cover" />
              </View>
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.categorySubtitle}>{category.subtitle}</Text>
            </View>
          ))}
        </View>

        <View style={styles.actionRow}>
          <Pressable style={styles.primaryButton} onPress={handleOrderNow}>
            <Text style={styles.buttonText}>Order Now</Text>
          </Pressable>
          <Pressable style={styles.secondaryButton} onPress={handleReserveTable}>
            <Text style={styles.buttonText}>Reserve Table</Text>
          </Pressable>
          <Pressable style={styles.outlineButton} onPress={handleCallUs}>
            <Text style={styles.outlineButtonText}>Call Us</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Visit us</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Address</Text>
            <Text style={styles.infoValue}>Narciso Street, Surigao City</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Hours</Text>
            <Text style={styles.infoValue}>Open daily: 7:00 AM - 9:00 PM</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Contact</Text>
            <Text style={styles.infoValue}>nelandbrentcafe26@gmail.com</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 18,
    paddingBottom: 34,
  },
  hero: {
    backgroundColor: COLORS.hero,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroTextBlock: {
    flex: 1,
    paddingRight: 12,
  },
  heroBadge: {
    backgroundColor: COLORS.heroBadge,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    alignSelf: 'center',
  },
  heroBadgeText: {
    color: COLORS.heroBadgeText,
    fontSize: 12,
    fontWeight: '700',
  },
  searchSection: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 24,
  },
  shopName: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.titleOnDark,
    marginBottom: 6,
  },
  tagline: {
    fontSize: 14,
    color: COLORS.subtitleOnDark,
  },
  searchInput: {
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.primaryText,
    marginTop: 10,
  },
  quickInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  quickInfoCard: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  quickInfoValue: {
    color: COLORS.primaryText,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  quickInfoLabel: {
    color: COLORS.secondaryText,
    fontSize: 12,
  },
  promoCard: {
    backgroundColor: COLORS.promo,
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
  },
  promoLabel: {
    fontSize: 12,
    color: COLORS.promoLabel,
    textTransform: 'uppercase',
    marginBottom: 6,
    fontWeight: '600',
  },
  promoTitle: {
    fontSize: 22,
    color: COLORS.titleOnDark,
    fontWeight: '700',
    marginBottom: 8,
  },
  promoText: {
    fontSize: 14,
    color: COLORS.promoText,
    lineHeight: 20,
  },
  promoButton: {
    marginTop: 14,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.promoButtonBg,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
  },
  promoButtonText: {
    color: COLORS.promoButtonText,
    fontSize: 13,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  section: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primaryText,
  },
  sectionAction: {
    color: COLORS.accent,
    fontWeight: '600',
    fontSize: 13,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  categoryCard: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 10,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryImageBase: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: COLORS.imageBase,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 10,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.primaryText,
  },
  categorySubtitle: {
    marginTop: 3,
    color: COLORS.secondaryText,
    fontSize: 12,
  },
  infoRow: {
    marginTop: 12,
  },
  infoLabel: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginBottom: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  infoValue: {
    color: COLORS.primaryText,
    fontSize: 15,
  },
  actionRow: {
    marginTop: 2,
  },
  primaryButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  secondaryButton: {
    backgroundColor: COLORS.accentAlt,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  outlineButton: {
    borderWidth: 1.5,
    borderColor: COLORS.outline,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  buttonText: {
    color: COLORS.buttonTextLight,
    fontSize: 16,
    fontWeight: '600',
  },
  outlineButtonText: {
    color: COLORS.outline,
    fontSize: 16,
    fontWeight: '600',
  },
});

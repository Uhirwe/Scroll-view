import React from 'react';
import { ScrollView, StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ScrollScreen() {
  const sampleData = [
    { id: 1, title: 'Beautiful Sunset', description: 'A stunning view of the sunset over the mountains', icon: 'sun.max' },
    { id: 2, title: 'Ocean Waves', description: 'The calming sound of waves crashing on the shore', icon: 'wave.3.right' },
    { id: 3, title: 'Forest Path', description: 'A peaceful walk through the ancient forest', icon: 'tree' },
    { id: 4, title: 'City Lights', description: 'The vibrant energy of the city at night', icon: 'building.2' },
    { id: 5, title: 'Mountain Peak', description: 'Reaching new heights and breathtaking views', icon: 'mountain.2' },
    { id: 6, title: 'Garden Flowers', description: 'Colorful blooms dancing in the gentle breeze', icon: 'leaf' },
    { id: 7, title: 'Starry Night', description: 'A clear night sky filled with countless stars', icon: 'star' },
    { id: 8, title: 'Waterfall', description: 'The powerful rush of water cascading down rocks', icon: 'drop' },
  ];

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          Scroll View Demo
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Scroll down to see more content
        </ThemedText>
      </ThemedView>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <ThemedView style={styles.heroSection}>
          <Image
            source={require('@/assets/images/react-logo.png')}
            style={styles.heroImage}
          />
          <ThemedText type="subtitle" style={styles.heroTitle}>
            Welcome to the Scroll View
          </ThemedText>
          <ThemedText style={styles.heroDescription}>
            This is a demonstration of a ScrollView component with various content types including cards, images, and interactive elements.
          </ThemedText>
        </ThemedView>

        {/* Cards Section */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Featured Items
          </ThemedText>
          {sampleData.map((item) => (
            <TouchableOpacity key={item.id} style={styles.card}>
              <ThemedView style={styles.cardContent}>
                <View style={styles.cardIcon}>
                  <IconSymbol name={item.icon} size={24} color="#007AFF" />
                </View>
                <View style={styles.cardText}>
                  <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
                    {item.title}
                  </ThemedText>
                  <ThemedText style={styles.cardDescription}>
                    {item.description}
                  </ThemedText>
                </View>
              </ThemedView>
            </TouchableOpacity>
          ))}
        </ThemedView>

        {/* Text Content Section */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            About This Demo
          </ThemedText>
          <ThemedText style={styles.paragraph}>
            This scroll view demonstrates various React Native components working together to create a rich, interactive experience. The ScrollView component allows users to scroll through content that extends beyond the screen height.
          </ThemedText>
          <ThemedText style={styles.paragraph}>
            Key features demonstrated here include:
          </ThemedText>
          <ThemedText style={styles.bulletPoint}>
            • Scrollable content with vertical scrolling
          </ThemedText>
          <ThemedText style={styles.bulletPoint}>
            • Interactive touchable elements
          </ThemedText>
          <ThemedText style={styles.bulletPoint}>
            • Themed components for light/dark mode support
          </ThemedText>
          <ThemedText style={styles.bulletPoint}>
            • Icons and images for visual appeal
          </ThemedText>
          <ThemedText style={styles.bulletPoint}>
            • Responsive layout and styling
          </ThemedText>
        </ThemedView>

        {/* Bottom Spacer */}
        <ThemedView style={styles.bottomSpacer}>
          <ThemedText style={styles.bottomText}>
            You've reached the end! 🎉
          </ThemedText>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#f8f9fa',
  },
  headerTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    textAlign: 'center',
    opacity: 0.7,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroSection: {
    alignItems: 'center',
    padding: 20,
    margin: 20,
    borderRadius: 12,
    backgroundColor: '#e3f2fd',
  },
  heroImage: {
    width: 80,
    height: 80,
    marginBottom: 16,
  },
  heroTitle: {
    textAlign: 'center',
    marginBottom: 12,
  },
  heroDescription: {
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    margin: 20,
    marginTop: 0,
  },
  sectionTitle: {
    marginBottom: 16,
    paddingLeft: 4,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardContent: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f8ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    marginBottom: 4,
  },
  cardDescription: {
    opacity: 0.7,
    lineHeight: 18,
  },
  paragraph: {
    marginBottom: 12,
    lineHeight: 22,
  },
  bulletPoint: {
    marginLeft: 16,
    marginBottom: 8,
    lineHeight: 20,
  },
  bottomSpacer: {
    alignItems: 'center',
    padding: 40,
  },
  bottomText: {
    fontSize: 16,
    opacity: 0.6,
  },
});

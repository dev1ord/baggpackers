import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Compass, Plane, MapPin, TrendingUp, Globe } from 'lucide-react-native';
import Card from '@/components/Card';
import HotspotCard from '@/components/HotspotCard';
import { Colors, Spacing, BorderRadius } from '@/constants/Colors';
import { hotspots } from '@/data/mockData';

export default function HomeScreen() {
  console.log('HomeScreen rendered'); // Debug log
  
  const [fontsLoaded] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const featuredHotspots = hotspots.slice(0, 2);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>🎒</Text>
            <Text style={styles.appName}>Baggpackers</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.greeting}>Where to next, explorer?</Text>
          <Text style={styles.subtitle}>Discover visa-free destinations and budget-friendly adventures</Text>
          
          <TouchableOpacity style={styles.ctaButton}>
            <Compass color={Colors.dark.background} size={20} />
            <Text style={styles.ctaText}>Find visa-free escapes</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Globe color={Colors.dark.primary} size={24} />
            <Text style={styles.statNumber}>127</Text>
            <Text style={styles.statLabel}>Countries</Text>
          </Card>
          
          <Card style={styles.statCard}>
            <MapPin color={Colors.dark.secondary} size={24} />
            <Text style={styles.statNumber}>2.8k</Text>
            <Text style={styles.statLabel}>Hotspots</Text>
          </Card>
          
          <Card style={styles.statCard}>
            <TrendingUp color="#FF6B6B" size={24} />
            <Text style={styles.statNumber}>15k</Text>
            <Text style={styles.statLabel}>Tips</Text>
          </Card>
        </View>

        {/* Featured Destinations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔥 Trending Destinations</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.destinationScroll}>
            <TouchableOpacity style={styles.destinationCard}>
              <Image
                source={{ uri: 'https://blog.bangkokair.com/wp-content/uploads/2024/10/Cover_bangkok-travel-guide-thailand-capital.jpg' }}
                style={styles.destinationImage}
              />
              <View style={styles.destinationOverlay}>
                <Text style={styles.destinationName}>Thailand</Text>
                <Text style={styles.destinationInfo}>Visa Free • $15/day</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.destinationCard}>
              <Image
                source={{ uri: 'https://static.toiimg.com/thumb/110640892/Vietnam.jpg?width=1200&height=900' }}
                style={styles.destinationImage}
              />
              <View style={styles.destinationOverlay}>
                <Text style={styles.destinationName}>Vietnam</Text>
                <Text style={styles.destinationInfo}>e-Visa • $12/day</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.destinationCard}>
              <Image
                source={{ uri: 'https://blogassets.airtel.in/wp-content/uploads/2024/11/Indonesia.png' }}
                style={styles.destinationImage}
              />
              <View style={styles.destinationOverlay}>
                <Text style={styles.destinationName}>Indonesia</Text>
                <Text style={styles.destinationInfo}>Visa Free • $16/day</Text>
              </View>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Featured Hotspots */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Hotspots</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {featuredHotspots.map((hotspot) => (
            <HotspotCard key={hotspot.id} hotspot={hotspot} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    fontSize: 24,
    marginRight: Spacing.xs,
  },
  appName: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: Colors.dark.text,
  },
  notificationButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.dark.surface,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.dark.primary,
    position: 'absolute',
    top: 2,
    right: 2,
  },
  welcomeSection: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  greeting: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: Colors.dark.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.dark.textSecondary,
    lineHeight: 24,
    marginBottom: Spacing.lg,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dark.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  ctaText: {
    color: Colors.dark.background,
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginLeft: Spacing.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
    marginHorizontal: Spacing.xs,
  },
  statNumber: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: Colors.dark.text,
    marginTop: Spacing.xs,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    marginTop: 2,
  },
  section: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: Colors.dark.text,
  },
  seeAll: {
    fontSize: 14,
    color: Colors.dark.primary,
    fontFamily: 'Inter-SemiBold',
  },
  destinationScroll: {
    marginLeft: -Spacing.md,
  },
  destinationCard: {
    width: 160,
    height: 120,
    marginLeft: Spacing.md,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
    position: 'relative',
  },
  destinationImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  destinationOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: Spacing.sm,
  },
  destinationName: {
    color: Colors.dark.text,
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
  },
  destinationInfo: {
    color: Colors.dark.textSecondary,
    fontSize: 12,
  },
});
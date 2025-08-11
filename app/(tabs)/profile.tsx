import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Settings, CreditCard as Edit, MapPin, Calendar, Heart, Bookmark, Globe } from 'lucide-react-native';
import Card from '@/components/Card';
import { Colors, Spacing, BorderRadius } from '@/constants/Colors';
import { sampleItineraries } from '@/data/mockData';

export default function ProfileScreen() {
  const [fontsLoaded] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const userStats = [
    { label: 'Countries Visited', value: '12', icon: Globe },
    { label: 'Tips Shared', value: '8', icon: Heart },
    { label: 'Saved Trips', value: '15', icon: Bookmark },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Settings color={Colors.dark.textSecondary} size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Info */}
        <Card style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: 'https://media.licdn.com/dms/image/v2/D5603AQEmU2CRWfqfwA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1705508817304?e=2147483647&v=beta&t=ke4mpZA476hOSrvQ117suFO07ji2C0NnVatM5wC8Bxs' }}
                style={styles.avatar}
              />
              <TouchableOpacity style={styles.editAvatar}>
                <Edit color={Colors.dark.background} size={12} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.profileInfo}>
              <Text style={styles.userName}>Shreyash Srivastva</Text>
              <Text style={styles.userBio}>Digital nomad • Budget traveler</Text>
              <View style={styles.locationRow}>
                <MapPin color={Colors.dark.textSecondary} size={14} />
                <Text style={styles.location}>Currently in Lucknow, India</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.statsContainer}>
            {userStats.map((stat, index) => (
              <View key={index} style={styles.statItem}>
                <stat.icon color={Colors.dark.primary} size={20} />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Travel Preferences */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Travel Preferences</Text>
          <View style={styles.preferenceItem}>
            <Text style={styles.preferenceLabel}>Budget Range</Text>
            <Text style={styles.preferenceValue}>$15-25/day</Text>
          </View>
          <View style={styles.preferenceItem}>
            <Text style={styles.preferenceLabel}>Accommodation</Text>
            <Text style={styles.preferenceValue}>Hostels, Guesthouses</Text>
          </View>
          <View style={styles.preferenceItem}>
            <Text style={styles.preferenceLabel}>Travel Style</Text>
            <Text style={styles.preferenceValue}>Backpacking, Solo Travel</Text>
          </View>
        </Card>

        {/* My Itineraries */}
        <Card style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Itineraries</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {sampleItineraries.slice(0, 2).map((itinerary) => (
            <TouchableOpacity key={itinerary.id} style={styles.itineraryItem}>
              <View style={styles.itineraryInfo}>
                <Text style={styles.itineraryTitle}>{itinerary.title}</Text>
                <Text style={styles.itineraryMeta}>
                  {itinerary.duration} • {itinerary.countries.join(', ')}
                </Text>
                <Text style={styles.itineraryBudget}>{itinerary.totalBudget}</Text>
              </View>
              <View style={styles.itineraryStats}>
                <Heart color={Colors.dark.textSecondary} size={16} />
                <Text style={styles.itineraryLikes}>{itinerary.likes}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </Card>

        {/* Quick Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionButton}>
            <Calendar color={Colors.dark.primary} size={24} />
            <Text style={styles.actionText}>Plan New Trip</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Heart color={Colors.dark.primary} size={24} />
            <Text style={styles.actionText}>Share a Tip</Text>
          </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
    borderBottomColor: Colors.dark.border,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: Colors.dark.text,
  },
  settingsButton: {
    padding: Spacing.sm,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
  },
  profileCard: {
    marginBottom: Spacing.md,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  editAvatar: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.dark.primary,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: Colors.dark.text,
    marginBottom: 4,
  },
  userBio: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    marginBottom: Spacing.xs,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  location: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    marginLeft: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: Spacing.md,
    borderTopColor: Colors.dark.border,
    borderTopWidth: 1,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: Colors.dark.text,
    marginTop: Spacing.xs,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    marginTop: 2,
    textAlign: 'center',
  },
  section: {
    marginBottom: Spacing.md,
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
    marginBottom: Spacing.md,
  },
  seeAll: {
    fontSize: 14,
    color: Colors.dark.primary,
    fontFamily: 'Inter-SemiBold',
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomColor: Colors.dark.border,
    borderBottomWidth: 1,
  },
  preferenceLabel: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
  },
  preferenceValue: {
    fontSize: 14,
    color: Colors.dark.text,
    fontFamily: 'Inter-SemiBold',
  },
  itineraryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomColor: Colors.dark.border,
    borderBottomWidth: 1,
  },
  itineraryInfo: {
    flex: 1,
  },
  itineraryTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: Colors.dark.text,
    marginBottom: 4,
  },
  itineraryMeta: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    marginBottom: 2,
  },
  itineraryBudget: {
    fontSize: 14,
    color: Colors.dark.primary,
    fontFamily: 'Inter-SemiBold',
  },
  itineraryStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itineraryLikes: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    marginLeft: 4,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
  },
  actionButton: {
    flex: 1,
    backgroundColor: Colors.dark.surface,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    marginHorizontal: Spacing.xs,
  },
  actionText: {
    fontSize: 14,
    color: Colors.dark.text,
    fontFamily: 'Inter-SemiBold',
    marginTop: Spacing.sm,
  },
});
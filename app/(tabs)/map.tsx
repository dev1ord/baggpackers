import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Filter, MapPin, Wifi, Chrome as Home, Coffee } from 'lucide-react-native';
import Card from '@/components/Card';
import { Colors, Spacing, BorderRadius } from '@/constants/Colors';

export default function MapScreen() {
  const [fontsLoaded] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
  });

  const [activeFilter, setActiveFilter] = useState('all');

  if (!fontsLoaded) {
    return null;
  }

  const filters = [
    { id: 'all', label: 'All', icon: MapPin },
    { id: 'visa-free', label: 'Visa Free', icon: MapPin },
    { id: 'hostels', label: 'Hostels', icon: Home },
    { id: 'wifi', label: 'WiFi Cafes', icon: Wifi },
  ];

  const mapLocations = [
    {
      id: '1',
      name: 'Mad Monkey Hostel',
      type: 'accommodation',
      location: 'Bangkok, Thailand',
      price: '$8/night',
      rating: 4.2,
      features: ['WiFi', 'Rooftop Bar', 'Social Area'],
    },
    {
      id: '2',
      name: 'Digital Nomad Cafe',
      type: 'cafe',
      location: 'Canggu, Bali',
      price: 'Free WiFi',
      rating: 4.6,
      features: ['Fast WiFi', 'Power Outlets', 'Quiet Zone'],
    },
    {
      id: '3',
      name: 'Backpacker Central',
      type: 'accommodation',
      location: 'Ho Chi Minh City, Vietnam',
      price: '$6/night',
      rating: 4.0,
      features: ['Free Breakfast', 'Tours', 'Laundry'],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Map & Explore</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Filter color={Colors.dark.primary} size={20} />
        </TouchableOpacity>
      </View>

      {/* Map Placeholder */}
      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <MapPin color={Colors.dark.primary} size={48} />
          <Text style={styles.mapPlaceholderText}>Interactive Map</Text>
          <Text style={styles.mapSubtext}>Explore budget-friendly destinations worldwide</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter.id}
            style={[
              styles.filterTab,
              activeFilter === filter.id && styles.activeFilterTab,
            ]}
            onPress={() => setActiveFilter(filter.id)}
          >
            <filter.icon 
              color={activeFilter === filter.id ? Colors.dark.background : Colors.dark.textSecondary} 
              size={16} 
            />
            <Text style={[
              styles.filterTabText,
              activeFilter === filter.id && styles.activeFilterTabText,
            ]}>
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Location List */}
      <ScrollView style={styles.locationList} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Nearby Locations</Text>
        
        {mapLocations.map((location) => (
          <Card key={location.id} style={styles.locationCard}>
            <View style={styles.locationHeader}>
              <View style={styles.locationInfo}>
                <Text style={styles.locationName}>{location.name}</Text>
                <Text style={styles.locationAddress}>{location.location}</Text>
              </View>
              <View style={styles.locationMeta}>
                <Text style={styles.locationPrice}>{location.price}</Text>
                <Text style={styles.locationRating}>⭐ {location.rating}</Text>
              </View>
            </View>
            
            <View style={styles.featureContainer}>
              {location.features.map((feature, index) => (
                <View key={index} style={styles.featureTag}>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </Card>
        ))}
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
  filterButton: {
    padding: Spacing.sm,
    backgroundColor: Colors.dark.surface,
    borderRadius: BorderRadius.md,
  },
  mapContainer: {
    height: 200,
    margin: Spacing.md,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: Colors.dark.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.dark.border,
    borderStyle: 'dashed',
  },
  mapPlaceholderText: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: Colors.dark.text,
    marginTop: Spacing.sm,
  },
  mapSubtext: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    marginTop: Spacing.xs,
  },
  filterContainer: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
    backgroundColor: Colors.dark.surface,
    borderRadius: BorderRadius.md,
  },
  activeFilterTab: {
    backgroundColor: Colors.dark.primary,
  },
  filterTabText: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    marginLeft: Spacing.xs,
    fontFamily: 'Inter-SemiBold',
  },
  activeFilterTabText: {
    color: Colors.dark.background,
  },
  locationList: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: Colors.dark.text,
    marginBottom: Spacing.md,
  },
  locationCard: {
    marginBottom: Spacing.md,
  },
  locationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  locationInfo: {
    flex: 1,
  },
  locationName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: Colors.dark.text,
    marginBottom: 2,
  },
  locationAddress: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
  },
  locationMeta: {
    alignItems: 'flex-end',
  },
  locationPrice: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: Colors.dark.primary,
    marginBottom: 2,
  },
  locationRating: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
  },
  featureContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  featureTag: {
    backgroundColor: Colors.dark.background,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    marginRight: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  featureText: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
  },
});
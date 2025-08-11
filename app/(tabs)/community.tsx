import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Plus, Filter, TrendingUp } from 'lucide-react-native';
import SearchBar from '@/components/SearchBar';
import CommunityTipCard from '@/components/CommunityTipCard';
import { Colors, Spacing, BorderRadius } from '@/constants/Colors';
import { communityTips } from '@/data/mockData';
import { CommunityTip } from '@/types';

export default function CommunityScreen() {
  const [fontsLoaded] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredTips, setFilteredTips] = useState(communityTips);
  const [activeCategory, setActiveCategory] = useState('all');

  if (!fontsLoaded) {
    return null;
  }

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'budget', label: 'Budget' },
    { id: 'safety', label: 'Safety' },
    { id: 'transportation', label: 'Transport' },
    { id: 'accommodation', label: 'Stay' },
    { id: 'food', label: 'Food' },
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    filterTips(query, activeCategory);
  };

  const handleCategoryFilter = (category: string) => {
    setActiveCategory(category);
    filterTips(searchQuery, category);
  };

  const filterTips = (query: string, category: string) => {
    let filtered = communityTips;

    if (category !== 'all') {
      filtered = filtered.filter(tip => tip.category === category);
    }

    if (query.trim() !== '') {
      filtered = filtered.filter(tip =>
        tip.title.toLowerCase().includes(query.toLowerCase()) ||
        tip.content.toLowerCase().includes(query.toLowerCase()) ||
        tip.country.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFilteredTips(filtered);
  };

  const renderTip = ({ item }: { item: CommunityTip }) => (
    <CommunityTipCard tip={item} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Community Tips</Text>
          <TouchableOpacity style={styles.addButton}>
            <Plus color={Colors.dark.background} size={20} />
          </TouchableOpacity>
        </View>
        <Text style={styles.subtitle}>Travel hacks from fellow backpackers</Text>
      </View>

      <View style={styles.content}>
        <SearchBar
          placeholder="Search tips, countries, or topics..."
          value={searchQuery}
          onChangeText={handleSearch}
        />

        {/* Category Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryTab,
                activeCategory === category.id && styles.activeCategoryTab,
              ]}
              onPress={() => handleCategoryFilter(category.id)}
            >
              <Text style={[
                styles.categoryTabText,
                activeCategory === category.id && styles.activeCategoryTabText,
              ]}>
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <TrendingUp color={Colors.dark.primary} size={16} />
            <Text style={styles.statText}>{filteredTips.length} tips found</Text>
          </View>
        </View>

        {/* Tips List */}
        <FlatList
          data={filteredTips}
          renderItem={renderTip}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
    borderBottomColor: Colors.dark.border,
    borderBottomWidth: 1,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: Colors.dark.text,
  },
  addButton: {
    backgroundColor: Colors.dark.primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.dark.textSecondary,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
  },
  categoryContainer: {
    marginBottom: Spacing.md,
  },
  categoryTab: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
    backgroundColor: Colors.dark.surface,
    borderRadius: BorderRadius.md,
  },
  activeCategoryTab: {
    backgroundColor: Colors.dark.primary,
  },
  categoryTabText: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    fontFamily: 'Inter-SemiBold',
  },
  activeCategoryTabText: {
    color: Colors.dark.background,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    marginLeft: Spacing.xs,
  },
  listContainer: {
    paddingBottom: Spacing.xl,
  },
});
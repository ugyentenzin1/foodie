import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CustomTabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

export default function CustomTabBar({ state, descriptors, navigation }: CustomTabBarProps) {
  const router = useRouter();

  const handleProductsPress = () => {
    // Navigate to products screen
    router.push('/products');
  };

  return (
    <View style={styles.container}>
      {/* Main Tab Bar */}
      <View style={styles.tabBar}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const label = options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tab}
            >
              {options.tabBarIcon?.({ 
                color: '#FFFFFF', // White for both focused and unfocused
                focused: isFocused 
              })}
              <Text style={[
                styles.tabLabel, 
                { 
                  color: '#FFFFFF', // White text for both
                  fontWeight: isFocused ? '600' : '400' // Bold for focused
                }
              ]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={handleProductsPress}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={28} color="#FF6B35" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    backgroundColor: '#FF6B35', // Primary theme color
    borderTopWidth: 1,
    borderTopColor: '#FF6B35',
  },
  tabBar: {
    flexDirection: 'row',
    paddingBottom: 20, // Increased bottom padding to make room for FAB
    paddingTop: 12,
    height: 100, // Increased height to accommodate FAB
    backgroundColor: '#FF6B35', // Primary theme color
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 6,
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 70, // Positioned higher to not overlap with tab bar
    alignSelf: 'center',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF', // White FAB for contrast
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    // Add a subtle border for better definition
    borderWidth: 4,
    borderColor: '#FFFFFF', // Primary theme color border
  },
});
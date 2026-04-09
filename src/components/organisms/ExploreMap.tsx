import { View, Pressable, ScrollView } from "@/tw";
import { Image } from "@/tw/image";
import { Text } from "../atoms/Text";
import { Avatar } from "../atoms/Avatar";
import { Ionicons } from "@expo/vector-icons";
import MapView, { Marker } from "react-native-maps";
import { BlurView } from "expo-blur";
import {
  StyleSheet,
  Animated,
  PanResponder,
} from "react-native";
import { useCallback, useEffect, useRef, useState } from "react";
import { router } from "expo-router";
import type { MapLocation } from "../../features/explore/types";

type ExploreMapProps = {
  locations: MapLocation[];
};

const KONYA_REGION = {
  latitude: 37.8746,
  longitude: 32.4932,
  latitudeDelta: 0.12,
  longitudeDelta: 0.12,
};

const categoryColors: Record<string, string> = {
  cafe: "#8B4513",
  restaurant: "#FF6347",
  park: "#228B22",
  culture: "#9370DB",
  sport: "#1E90FF",
  other: "#536471",
};

const BOTTOM_STRIP_MIN = 80;
const BOTTOM_STRIP_MAX = 280;

export function ExploreMap({ locations }: ExploreMapProps) {
  const [selected, setSelected] = useState<MapLocation | null>(null);
  const maxVisible = 3;
  const mapRef = useRef<MapView>(null);

  // --- Animation values ---
  const cardY = useRef(new Animated.Value(300)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const searchScale = useRef(new Animated.Value(1)).current;
  const stripY = useRef(new Animated.Value(0)).current;
  const stripOffset = useRef(0);

  // --- Card animations ---
  useEffect(() => {
    if (selected) {
      mapRef.current?.animateToRegion(
        {
          latitude: selected.latitude - 0.015,
          longitude: selected.longitude,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        },
        400
      );

      Animated.parallel([
        Animated.spring(cardY, {
          toValue: 0,
          damping: 18,
          stiffness: 200,
          mass: 0.8,
          useNativeDriver: true,
        }),
        Animated.timing(cardOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(searchScale, {
          toValue: 0.9,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(cardY, {
          toValue: 300,
          damping: 22,
          stiffness: 180,
          useNativeDriver: true,
        }),
        Animated.timing(cardOpacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(searchScale, {
          toValue: 1,
          damping: 18,
          stiffness: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [selected]);

  // --- Bottom strip pan responder ---
  const stripPan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 5,
      onPanResponderGrant: () => {
        stripOffset.current = (stripY as any)._value || 0;
      },
      onPanResponderMove: (_, g) => {
        const newVal = Math.max(
          0,
          Math.min(BOTTOM_STRIP_MAX - BOTTOM_STRIP_MIN, stripOffset.current - g.dy)
        );
        stripY.setValue(newVal);
      },
      onPanResponderRelease: (_, g) => {
        const current = stripOffset.current - g.dy;
        const expanded = current > (BOTTOM_STRIP_MAX - BOTTOM_STRIP_MIN) / 2;
        Animated.spring(stripY, {
          toValue: expanded ? BOTTOM_STRIP_MAX - BOTTOM_STRIP_MIN : 0,
          damping: 18,
          stiffness: 200,
          useNativeDriver: false,
        }).start();
      },
    })
  ).current;

  // --- Handlers ---
  const handleSelect = useCallback(
    (loc: MapLocation) => {
      setSelected((prev) => (prev?.id === loc.id ? null : loc));
    },
    []
  );

  const handleDeselect = useCallback(() => setSelected(null), []);

  // --- Interpolations ---
  const searchOpacity = searchScale.interpolate({
    inputRange: [0.9, 1],
    outputRange: [0.7, 1],
  });

  const bottomContentOpacity = stripY.interpolate({
    inputRange: [0, (BOTTOM_STRIP_MAX - BOTTOM_STRIP_MIN) * 0.5],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  const stripHeight = stripY.interpolate({
    inputRange: [0, BOTTOM_STRIP_MAX - BOTTOM_STRIP_MIN],
    outputRange: [BOTTOM_STRIP_MIN, BOTTOM_STRIP_MAX],
    extrapolate: "clamp",
  });

  return (
    <View className="flex-1">
      {/* Map */}
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFillObject}
        initialRegion={KONYA_REGION}
        showsUserLocation
        showsMyLocationButton={false}
        showsCompass={false}
        onPress={handleDeselect}
      >
        {locations.map((loc) => {
          const isSelected = selected?.id === loc.id;
          const color = categoryColors[loc.category];
          return (
            <Marker
              key={loc.id}
              coordinate={{ latitude: loc.latitude, longitude: loc.longitude }}
              onPress={(e) => {
                e.stopPropagation();
                handleSelect(loc);
              }}
              anchor={{ x: 0.5, y: 0.5 }}
            >
              <MarkerPin loc={loc} isSelected={isSelected} color={color} />
            </Marker>
          );
        })}
      </MapView>

      {/* Search overlay */}
      <Animated.View
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          top: 60,
          borderRadius: 9999,
          transform: [{ scale: searchScale }],
          opacity: searchOpacity,
        }}
      >
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 9999,
            paddingHorizontal: 16,
            paddingVertical: 12,
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
            elevation: 4,
          }}
        >
          <Ionicons name="search" size={18} color="#8B98A5" />
          <Text variant="body" style={{ fontSize: 15, color: "#8B98A5" }}>
            Konum ara...
          </Text>
        </View>
      </Animated.View>

      {/* Context card */}
      {selected && (
        <Animated.View
          style={{
            position: "absolute",
            left: 16,
            right: 16,
            top: 130,
            transform: [{ translateY: cardY }],
            opacity: cardOpacity,
          }}
        >
          <ContextCard
            location={selected}
            maxVisible={maxVisible}
            onClose={handleDeselect}
          />
        </Animated.View>
      )}

      {/* Bottom strip */}
      <Animated.View
        {...stripPan.panHandlers}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: stripHeight,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          overflow: "hidden",
        }}
      >
        <BlurView
          intensity={80}
          tint="systemChromeMaterial"
          style={{
            flex: 1,
            paddingHorizontal: 16,
            paddingTop: 8,
            paddingBottom: 36,
          }}
        >
          {/* Drag handle */}
          <View className="items-center mb-[6px]">
            <View className="w-[36px] h-[4px] rounded-full bg-bg-tertiary" />
          </View>

          {/* Always visible */}
          <View className="flex-row items-center justify-between">
            <View>
              <Text variant="bodyBold">{locations.length} aktif konum</Text>
              <Text variant="caption">
                {locations.reduce((sum, l) => sum + l.totalPeople, 0)} kişi aktif
              </Text>
            </View>
            <Pressable
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 9999,
                borderWidth: 1,
                borderColor: "#CFD9DE",
                backgroundColor: "rgba(255,255,255,0.6)",
              }}
              className="active:opacity-70"
            >
              <View className="flex-row items-center" style={{ gap: 6 }}>
                <Ionicons name="navigate" size={14} color="#0F1419" />
                <Text variant="bodyBold" style={{ fontSize: 13 }}>Yakınımda</Text>
              </View>
            </Pressable>
          </View>

          {/* Expanded — popüler konumlar */}
          <Animated.View style={{ marginTop: 12, opacity: bottomContentOpacity }}>
            <Text variant="caption" style={{ marginBottom: 8 }}>Popüler Konumlar</Text>
            {locations.slice(0, 4).map((loc) => (
              <Pressable
                key={loc.id}
                className="active:opacity-70"
                onPress={() => handleSelect(loc)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 10,
                  paddingVertical: 6,
                }}
              >
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    overflow: "hidden",
                    borderWidth: 1.5,
                    borderColor: categoryColors[loc.category],
                  }}
                >
                  <Image
                    source={{ uri: loc.imageUri }}
                    className="w-full h-full object-cover"
                  />
                </View>
                <View className="flex-1">
                  <Text variant="bodyBold" style={{ fontSize: 13 }}>{loc.name}</Text>
                  <Text variant="caption" style={{ fontSize: 11 }}>
                    {loc.totalPeople} kişi · {loc.totalPosts} gönderi
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={14} color="#8B98A5" />
              </Pressable>
            ))}
          </Animated.View>
        </BlurView>
      </Animated.View>
    </View>
  );
}

// --- Sub components ---

function MarkerPin({
  loc,
  isSelected,
  color,
}: {
  loc: MapLocation;
  isSelected: boolean;
  color: string;
}) {
  const size = isSelected ? 54 : 46;

  return (
    <View style={{ width: 62, height: 62, alignItems: "center", justifyContent: "flex-end" }}>
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: isSelected ? 3.5 : 2.5,
          borderColor: isSelected ? color : "#FFFFFF",
          overflow: "hidden",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: isSelected ? 4 : 2 },
          shadowOpacity: isSelected ? 0.3 : 0.25,
          shadowRadius: isSelected ? 12 : 8,
          elevation: isSelected ? 8 : 4,
        }}
      >
        <Image source={{ uri: loc.imageUri }} className="w-full h-full object-cover" />
      </View>
      <View
        style={{
          position: "absolute",
          top: -2,
          right: -4,
          flexDirection: "row",
          alignItems: "center",
          gap: 2,
          backgroundColor: "#FFFFFF",
          borderRadius: 10,
          paddingHorizontal: 5,
          paddingVertical: 2,
          borderWidth: 1.5,
          borderColor: color,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.12,
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        <Ionicons name="people" size={8} color={color} />
        <Text variant="label" style={{ fontSize: 9, fontWeight: "700", lineHeight: 11, color }}>
          {loc.totalPeople}
        </Text>
      </View>
    </View>
  );
}

function ContextCard({
  location,
  maxVisible,
  onClose,
}: {
  location: MapLocation;
  maxVisible: number;
  onClose: () => void;
}) {
  const color = categoryColors[location.category];

  return (
    <View
      className="bg-bg-primary"
      style={{
        borderRadius: 20,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 24,
        elevation: 8,
      }}
    >
      {/* Header */}
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center" style={{ gap: 10, flex: 1 }}>
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              overflow: "hidden",
              borderWidth: 2,
              borderColor: color,
            }}
          >
            <Image source={{ uri: location.imageUri }} className="w-full h-full object-cover" />
          </View>
          <View className="flex-1">
            <Text variant="bodyBold" style={{ fontSize: 16 }}>{location.name}</Text>
            <Text variant="label" style={{ fontSize: 11, color }}>
              {location.category === "cafe" ? "Kafe" :
               location.category === "restaurant" ? "Restoran" :
               location.category === "park" ? "Park" :
               location.category === "culture" ? "Kültür" :
               location.category === "sport" ? "Spor" : "Diğer"}
            </Text>
          </View>
        </View>
        <Pressable
          onPress={onClose}
          style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            backgroundColor: "#EFF3F4",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text variant="body" style={{ fontSize: 14, lineHeight: 16 }}>✕</Text>
        </Pressable>
      </View>

      {/* Avatars */}
      <View className="flex-row items-center" style={{ marginTop: 14, gap: 8 }}>
        <View className="flex-row">
          {location.recentUsers.slice(0, maxVisible).map((user, index) => (
            <View
              key={user.id}
              style={{
                marginLeft: index === 0 ? 0 : -10,
                borderWidth: 2,
                borderColor: "#FFFFFF",
                borderRadius: 16,
                zIndex: maxVisible - index,
              }}
            >
              <Avatar uri={user.avatarUri} fallback={user.name} size="sm" />
            </View>
          ))}
        </View>
        <Text variant="caption" style={{ fontSize: 13 }}>
          {location.recentUsers[0]?.name}
          {location.totalPeople > 1 && (
            <Text variant="bodyBold" style={{ fontSize: 13 }}>
              {" "}+ {location.totalPeople - 1} kişi daha
            </Text>
          )}
        </Text>
      </View>

      {/* Stats */}
      <View className="flex-row items-center" style={{ marginTop: 10, gap: 20 }}>
        <View className="flex-row items-center" style={{ gap: 5 }}>
          <Ionicons name="people-outline" size={16} color="#536471" />
          <Text variant="bodyBold" className="text-text-brand">{location.totalPeople}</Text>
          <Text variant="caption">kişi</Text>
        </View>
        <View className="flex-row items-center" style={{ gap: 5 }}>
          <Ionicons name="images-outline" size={16} color="#536471" />
          <Text variant="bodyBold" className="text-text-brand">{location.totalPosts}</Text>
          <Text variant="caption">gönderi</Text>
        </View>
      </View>

      {/* Carousel */}
      <View style={{ marginTop: 14 }}>
        <Text variant="caption" style={{ marginBottom: 8, fontSize: 12 }}>Son paylaşımlar</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="flex-row"
          style={{ marginHorizontal: -4 }}
        >
          {location.recentPosts.slice(0, 5).map((post) => (
            <Pressable
              key={post.id}
              style={{ marginHorizontal: 4 }}
              className="active:opacity-80"
            >
              <View
                style={{
                  width: 88,
                  height: 88,
                  borderRadius: 12,
                  overflow: "hidden",
                }}
              >
                <Image source={{ uri: post.imageUri }} className="w-full h-full object-cover" />
              </View>
              <View
                style={{
                  position: "absolute",
                  bottom: 4,
                  left: 4,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 3,
                  backgroundColor: "rgba(0,0,0,0.55)",
                  borderRadius: 8,
                  paddingHorizontal: 5,
                  paddingVertical: 2,
                }}
              >
                <Image
                  source={{ uri: post.authorAvatar }}
                  style={{ width: 12, height: 12, borderRadius: 6 }}
                  className="object-cover"
                />
                <Text variant="label" className="text-text-inverse" style={{ fontSize: 8 }}>
                  {post.authorName}
                </Text>
              </View>
            </Pressable>
          ))}

          <Pressable
            style={{ marginHorizontal: 4 }}
            className="active:opacity-70"
            onPress={() => {
              onClose();
              router.push(`/location/${location.id}`);
            }}
          >
            <View
              style={{
                width: 88,
                height: 88,
                borderRadius: 12,
                backgroundColor: "#F7F9FA",
                borderWidth: 1,
                borderColor: "#CFD9DE",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <Ionicons name="chevron-forward" size={22} color="#536471" />
              <Text variant="label" style={{ fontSize: 10, color: "#536471", fontWeight: "600" }}>
                Tümünü Gör
              </Text>
            </View>
          </Pressable>
        </ScrollView>
      </View>
    </View>
  );
}

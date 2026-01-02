import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  FlatList,
  SafeAreaView,
  StatusBar,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { fetchPosts } from '../services/api';
import PostCard from '../components/PostCard';
import LoadingIndicator from '../components/LoadingIndicator';
import ErrorMessage from '../components/ErrorMessage';
import { globalStyles } from '../styles/globalStyles';
import { COLORS } from '../utils/constants';

const HomeScreen = ({ navigation }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const loadPosts = async (pageNumber = 1, isRefreshing = false) => {
    try {
      if (pageNumber === 1 && !isRefreshing) {
        setLoading(true);
      } else if (pageNumber > 1) {
        setLoadingMore(true);
      }
      
      setError(null);
      const result = await fetchPosts(pageNumber);
      
      if (pageNumber === 1) {
        setPosts(result.data);
      } else {
        setPosts(prevPosts => [...prevPosts, ...result.data]);
      }
      
      setHasMore(result.hasMore);
      setPage(pageNumber);
    } catch (err) {
      setError('Failed to load posts. Please try again.');
      console.error('Error loading posts:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
      setLoadingMore(false);
    }
  };

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadPosts(1, true);
  }, []);

  const handleLoadMore = useCallback(() => {
    if (!loadingMore && hasMore && !loading) {
      loadPosts(page + 1);
    }
  }, [loadingMore, hasMore, page, loading]);

  useEffect(() => {
    loadPosts();
  }, []);

  const handleCardPress = (post) => {
    navigation.navigate('Profile', { post });
  };

  const renderPostItem = ({ item }) => (
    <PostCard post={item} onPress={() => handleCardPress(item)} />
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    
    return (
      <View style={{ paddingVertical: 20 }}>
        <ActivityIndicator size="small" color={COLORS.primary} />
      </View>
    );
  };

  const renderEmptyList = () => {
    if (loading) return null;
    
    return (
      <View style={globalStyles.errorContainer}>
        <Text style={globalStyles.errorText}>No posts found</Text>
      </View>
    );
  };

  if (loading && page === 1) {
    return <LoadingIndicator message="Loading posts..." />;
  }

  if (error && page === 1) {
    return <ErrorMessage message={error} onRetry={() => loadPosts(1)} />;
  }

  return (
    <SafeAreaView style={globalStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#6200ee" />
      <FlatList
        data={posts}
        renderItem={renderPostItem}
        keyExtractor={(item) => `post-${item.id}-${page}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ 
          paddingBottom: 16,
          flexGrow: 1,
        }}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmptyList}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
        removeClippedSubviews={true} // Optimize memory usage
        maxToRenderPerBatch={10} // Optimize performance
        initialNumToRender={10} // Initial number of items to render
        windowSize={21} // Render area multiplier
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
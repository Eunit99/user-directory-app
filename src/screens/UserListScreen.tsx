import React, { useEffect, useState } from 'react';
import { FlatList, View, StyleSheet, RefreshControl, ListRenderItem } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Appbar,
  Card,
  Title,
  Paragraph,
  ActivityIndicator,
  Button,
  Snackbar,
} from 'react-native-paper';
import { RootStackParamList, User } from '../types/types';
import { useAppDispatch, useAppSelector } from '../redux/store';
import { clearError, fetchUsers, selectError, selectIsLoading, selectUsers } from '../redux/slices/userSlice';




type UserListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'UserList'
>;

interface UserListScreenProps {
  navigation: UserListScreenNavigationProp;
}

const UserListScreen: React.FC<UserListScreenProps> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectUsers);
  const isLoading = useAppSelector(selectIsLoading);
  const error = useAppSelector(selectError);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleRefresh = async (): Promise<void> => {
    setRefreshing(true);
    await dispatch(fetchUsers());
    setRefreshing(false);
  };

  const handleRetry = (): void => {
    dispatch(clearError());
    dispatch(fetchUsers());
  };

  const renderUserItem: ListRenderItem<User> = ({ item }) => (
    <Card
      style={styles.card}
      onPress={() => navigation.navigate('UserDetail', { userId: item.id })}
    >
      <Card.Content>
        <Title style={styles.name}>{item.name}</Title>
        <Paragraph style={styles.email}>{item.email}</Paragraph>
        <Paragraph style={styles.company}>{item.company.name}</Paragraph>
      </Card.Content>
    </Card>
  );

  const renderEmptyComponent = (): React.ReactElement | null => {
    if (isLoading && !refreshing) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" animating={true} />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centerContainer}>
          <Paragraph style={styles.errorText}>
            {error}
          </Paragraph>
          <Button
            mode="contained"
            onPress={handleRetry}
            style={styles.retryButton}
          >
            Retry
          </Button>
        </View>
      );
    }

    return null;
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="User Directory" />
      </Appbar.Header>

      <FlatList<User>
        data={users}
        renderItem={renderUserItem}
        keyExtractor={(item: User) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#6200ee']}
          />
        }
        ListEmptyComponent={renderEmptyComponent}
      />

      <Snackbar
        visible={!!error && !isLoading}
        onDismiss={() => dispatch(clearError())}
        duration={3000}
        action={{
          label: 'Dismiss',
          onPress: () => dispatch(clearError()),
        }}
      >
        {error || ''}
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  card: {
    marginBottom: 12,
    elevation: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  company: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    minHeight: 300,
  },
  errorText: {
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 16,
    color: '#d32f2f',
  },
  retryButton: {
    marginTop: 8,
  },
});

export default UserListScreen;